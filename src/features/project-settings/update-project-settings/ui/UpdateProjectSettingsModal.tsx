import { BaseModal } from '@/shared/ui/modal';
import { type FC, useEffect, useState } from 'react';
import { useValidationErrorsStore } from '@/shared/libs/api';
import { UpdateProjectSettingsForm } from '@/entities/project-settings/ui';
import type { UpdateProjectSettingsRequest } from '@/entities/project-settings/types';
import type { Project } from '@/entities/project/types';
import {
  useGetProjectSettingsQuery,
  useUpdateProjectSettingsMutation,
} from '@/entities/project-settings/api';

type Props = {
  modal: boolean;
  setModal: (modal: boolean) => void;
  project: Project;
};

export const UpdateProjectSettingsModal: FC<Props> = (props) => {
  const { modal, setModal, project } = props;
  const [request, setRequest] = useState<UpdateProjectSettingsRequest>({
    slackMentions: [],
    slackChannelWebhook: '',
  });

  const validationErrorsStore = useValidationErrorsStore();
  const getProjectSettingsQuery = useGetProjectSettingsQuery(project.id, {
    enabled: modal,
  });
  const updateProjectSettingsMutation = useUpdateProjectSettingsMutation({
    onError: validationErrorsStore.setFromError,
    onMutate: validationErrorsStore.clearAll,
    onSuccess: () => setModal(false),
  });

  const settings = getProjectSettingsQuery?.data?.settings;

  useEffect(() => {
    if (modal && settings) {
      setRequest({
        slackMentions: settings.slackMentions,
        slackChannelWebhook: settings.slackChannelWebhook,
      });
    }
  }, [modal, settings]);

  const onUpdate = () => {
    updateProjectSettingsMutation.mutate({ id: project.id, request });
  };

  return (
    <BaseModal
      title={`Update "${project.name}" project settings`}
      modal={modal}
      loading={getProjectSettingsQuery.isPending}
      onClose={validationErrorsStore.clearAll}
      setModal={setModal}
      onConfirm={onUpdate}
      confirmLoading={updateProjectSettingsMutation.isPending}
    >
      <UpdateProjectSettingsForm
        request={request}
        setRequest={setRequest}
        validationErrorsStore={validationErrorsStore}
      />
    </BaseModal>
  );
};
