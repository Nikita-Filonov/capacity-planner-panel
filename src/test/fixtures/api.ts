import {
  capacity,
  config,
  leo,
  maya,
  nextSprint,
  project,
  role,
  settings,
  sprint,
  task,
  trackerRule,
  vacation,
} from '@/test/fixtures/demo';

type RecordData = { id: number; [key: string]: unknown };
type RecordedRequest = {
  method: string;
  pathname: string;
  search: string;
  payload: unknown;
};
type Reply = { status: number; body?: unknown };

const ok = (body?: unknown): Reply => ({
  status: body === undefined ? 204 : 200,
  body,
});

export const createDemoApi = () => {
  const requests: RecordedRequest[] = [];
  const unexpected: string[] = [];
  const nextReplies = new Map<string, Reply>();
  const collections: Record<
    string,
    { entry: string; list: string; records: RecordData[] }
  > = {
    projects: { entry: 'project', list: 'projects', records: [{ ...project }] },
    roles: { entry: 'role', list: 'roles', records: [{ ...role }] },
    users: { entry: 'user', list: 'users', records: [{ ...maya }, { ...leo }] },
    sprints: {
      entry: 'sprint',
      list: 'sprints',
      records: [{ ...sprint }, { ...nextSprint }],
    },
    'sprint-tasks': { entry: 'task', list: 'tasks', records: [{ ...task }] },
    'user-vacations': {
      entry: 'vacation',
      list: 'vacations',
      records: [{ ...vacation }],
    },
    'role-tracker-rules': {
      entry: 'rule',
      list: 'rules',
      records: [{ ...trackerRule }],
    },
  };
  let projectSettings = { ...settings };
  let nextId = 10;

  const handle = (
    method: string,
    url: URL,
    payload?: Record<string, unknown>,
  ): Reply => {
    const { pathname, search, searchParams } = url;
    requests.push({ method, pathname, search, payload });
    if (pathname === '/config' && method === 'GET') return ok(config);
    if (!pathname.startsWith('/api/v1/')) {
      unexpected.push(method + ' ' + pathname);
      return { status: 404, body: { detail: 'Unknown path' } };
    }
    const nextReply = nextReplies.get(method + ' ' + pathname);
    if (nextReply) {
      nextReplies.delete(method + ' ' + pathname);
      return nextReply;
    }
    const [name, id, action] = pathname.slice('/api/v1/'.length).split('/');
    if (
      name === 'project-settings' &&
      id &&
      (method === 'GET' || method === 'PATCH')
    ) {
      if (method === 'PATCH')
        projectSettings = { ...projectSettings, ...payload };
      return ok({ settings: projectSettings });
    }
    if (name === 'sprints' && action === 'capacity' && method === 'GET')
      return ok(capacity);
    if (
      name === 'sprints' &&
      action === 'publish-capacity-report' &&
      method === 'POST'
    )
      return ok();
    if (name === 'sprint-tasks' && method === 'POST') {
      if (id === 'import-from-tracker-for-user') return ok({ task });
      if (
        [
          'clone',
          'import-from-tracker-for-users',
          'import-from-tracker-for-sprint',
          'pull-from-tracker',
          'push-to-tracker',
        ].includes(id)
      ) {
        return ok({ tasks: collections['sprint-tasks'].records });
      }
    }

    const collection = collections[name];
    if (collection && (!id || /^\d+$/.test(id))) {
      const index = collection.records.findIndex(
        (item) => item.id === Number(id),
      );
      if (method === 'GET' && !id) {
        return ok({
          [collection.list]: collection.records.filter((item) =>
            ['userId', 'projectId', 'sprintId', 'roleId'].every(
              (key) =>
                !searchParams.has(key) ||
                Number(searchParams.get(key)) === item[key],
            ),
          ),
        });
      }
      if (method === 'POST' && !id) {
        const item: RecordData = {
          ...collection.records[0],
          ...payload,
          id: nextId++,
        };
        if (name === 'sprints')
          item.users = collections.users.records.filter((user) =>
            (payload?.users as number[] | undefined)?.includes(user.id),
          );
        collection.records.unshift(item);
        return ok({ [collection.entry]: item });
      }
      if (index >= 0) {
        if (method === 'DELETE' && !action) {
          collection.records.splice(index, 1);
          return ok();
        }
        if (method === 'PATCH' && !action)
          collection.records[index] = {
            ...collection.records[index],
            ...payload,
          };
        if (name === 'sprints' && action === 'users' && method === 'PUT') {
          collection.records[index].users = collections.users.records.filter(
            (user) =>
              (payload?.users as number[] | undefined)?.includes(user.id),
          );
        }
        if (['GET', 'PATCH', 'PUT'].includes(method))
          return ok({ [collection.entry]: collection.records[index] });
      }
    }

    unexpected.push(method + ' ' + pathname + search);
    return { status: 404, body: { detail: 'Unknown API request' } };
  };

  return { handle, requests, unexpected, nextReplies };
};
