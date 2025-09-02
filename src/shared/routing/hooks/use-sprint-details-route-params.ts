import { useParams } from 'react-router-dom';

type Params = {
  sprintId: string;
  projectId: string;
};

export const useSprintDetailsRouteParams = () => {
  const { projectId, sprintId } = useParams<Params>();

  if (!projectId || !sprintId) {
    throw new Error('projectId & sprintId are required in route');
  }

  return { sprintId: Number(sprintId), projectId: Number(projectId) };
};
