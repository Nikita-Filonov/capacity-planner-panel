import {
  BaseMenu,
  DeleteMenuItem,
  DetailsMenuItem,
  EditMenuItem,
  SettingsMenuItem,
} from '@/shared/ui/menu';
import { type FC, useState } from 'react';
import type { Project } from '@/entities/project/types';

type Props = {
  project: Project;
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (project: Project) => void;
  onProjectDetails?: (project: Project) => void;
  onProjectSettings?: (project: Project) => void;
};

export const ProjectListItemMenu: FC<Props> = (props) => {
  const {
    project,
    onEditProject,
    onDeleteProject,
    onProjectDetails,
    onProjectSettings,
  } = props;
  const [menu, setMenu] = useState<null | HTMLElement>(null);

  const onClose = () => setMenu(null);

  const onEdit = () => {
    onClose();
    if (onEditProject) {
      onEditProject(project);
    }
  };

  const onDelete = () => {
    onClose();
    if (onDeleteProject) {
      onDeleteProject(project);
    }
  };

  const onDetails = () => {
    onClose();
    if (onProjectDetails) {
      onProjectDetails(project);
    }
  };

  const onSettings = () => {
    onClose();
    if (onProjectSettings) {
      onProjectSettings(project);
    }
  };

  return (
    <BaseMenu menu={menu} setMenu={setMenu}>
      <DetailsMenuItem onClick={onDetails} />
      <EditMenuItem onClick={onEdit} />
      <DeleteMenuItem onClick={onDelete} />
      <SettingsMenuItem onClick={onSettings} />
    </BaseMenu>
  );
};
