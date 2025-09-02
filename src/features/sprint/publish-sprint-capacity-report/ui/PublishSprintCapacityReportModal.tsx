import { FC } from 'react';
import type { SprintId } from '@/entities/sprint/types';
import { ActionModal } from '@/shared/ui/modal';
import { usePublishSprintCapacityReportMutation } from '@/entities/sprint/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  sprintId: SprintId;
};

export const PublishSprintCapacityReportModal: FC<Props> = (props) => {
  const { modal, setModal, sprintId } = props;
  const publishSprintCapacityReportMutation =
    usePublishSprintCapacityReportMutation({
      onSuccess: () => setModal(false),
    });

  const onPublish = () => {
    publishSprintCapacityReportMutation.mutate({ id: sprintId });
  };

  return (
    <ActionModal
      title={'Publish sprint capacity report?'}
      modal={modal}
      setModal={setModal}
      onConfirm={onPublish}
      confirmLoading={publishSprintCapacityReportMutation.isPending}
    />
  );
};
