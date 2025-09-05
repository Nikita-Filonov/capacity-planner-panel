import { WidgetView } from '@/shared/ui/views';
import { type FC, type PropsWithChildren, useState } from 'react';
import { SlackIcon } from '@/shared/ui/icon';
import RefreshIcon from '@mui/icons-material/Refresh';
import UploadOutlinedIcon from '@mui/icons-material/UploadOutlined';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import ViewKanbanOutlinedIcon from '@mui/icons-material/ViewKanbanOutlined';
import { PushSprintTasksModal } from '@/features/sprint-task/push-sprint-tasks/ui';
import { PullSprintTasksModal } from '@/features/sprint-task/pull-sprint-tasks/ui';
import { ImportSprintTasksForUsersView } from '@/features/sprint-task/import-sprint-tasks-for-users/ui';
import { PublishSprintCapacityReportModal } from '@/features/sprint/publish-sprint-capacity-report/ui';
import { ImportSprintTasksForSprintModal } from '@/features/sprint-task/import-sprint-tasks-for-sprint/ui';

type Props = {
  loading: boolean;
  sprintId: number;
  projectId: number;
  onRefresh: () => Promise<unknown>;
  onRefreshLoading: boolean;
} & PropsWithChildren;

export const SprintTasksByUserView: FC<Props> = (props) => {
  const {
    loading,
    sprintId,
    projectId,
    onRefresh,
    onRefreshLoading,
    children,
  } = props;
  const [pushSprintTasksModal, setPushSprintTasksModal] = useState(false);
  const [pullSprintTasksModal, setPullSprintTasksModal] = useState(false);
  const [importSprintTasksForSprintModal, setImportSprintTasksForSprintModal] =
    useState(false);
  const [
    publishSprintCapacityReportModal,
    setPublishSprintCapacityReportModal,
  ] = useState(false);

  const onPushToTracker = () => setPushSprintTasksModal(true);

  const onPullFromTracker = () => setPullSprintTasksModal(true);

  const onImportSprintTasksForSprint = () =>
    setImportSprintTasksForSprintModal(true);

  const onPublishSprintCapacityReport = () =>
    setPublishSprintCapacityReportModal(true);

  return (
    <WidgetView
      title={'Sprint tasks by users'}
      loading={loading}
      actions={[
        {
          icon: <SlackIcon fontSize={'small'} />,
          onClick: onPublishSprintCapacityReport,
        },
        {
          icon: <ViewKanbanOutlinedIcon fontSize={'small'} />,
          onClick: onImportSprintTasksForSprint,
        },
        {
          icon: <DownloadOutlinedIcon fontSize={'small'} />,
          onClick: onPullFromTracker,
        },
        {
          icon: <UploadOutlinedIcon fontSize={'small'} />,
          onClick: onPushToTracker,
        },
        {
          icon: <RefreshIcon fontSize={'small'} />,
          loading: onRefreshLoading,
          onClick: onRefresh,
        },
      ]}
    >
      <ImportSprintTasksForUsersView
        sprintId={sprintId}
        projectId={projectId}
      />
      {children}
      <PushSprintTasksModal
        modal={pushSprintTasksModal}
        setModal={setPushSprintTasksModal}
        sprintId={sprintId}
        projectId={projectId}
      />
      <PullSprintTasksModal
        modal={pullSprintTasksModal}
        setModal={setPullSprintTasksModal}
        sprintId={sprintId}
        projectId={projectId}
      />
      <ImportSprintTasksForSprintModal
        modal={importSprintTasksForSprintModal}
        setModal={setImportSprintTasksForSprintModal}
        sprintId={sprintId}
        projectId={projectId}
      />
      <PublishSprintCapacityReportModal
        modal={publishSprintCapacityReportModal}
        setModal={setPublishSprintCapacityReportModal}
        sprintId={sprintId}
      />
    </WidgetView>
  );
};
