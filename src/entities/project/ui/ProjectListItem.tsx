import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { BaseListItem } from '@/shared/ui/list-item';
import type { Project } from '@/entities/project/types';
import type { FC } from 'react';
import { ProjectListItemMenu } from './ProjectListItemMenu';
import { getProjectTitle } from '@/entities/project/libs';
import { getTrackerTitle } from '@/entities/tracker/libs';

type Props = {
  project: Project;
  readonly?: boolean;
  onOpenProject: (project: Project) => void;
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (project: Project) => void;
  onProjectDetails?: (project: Project) => void;
  onProjectSettings?: (project: Project) => void;
};

export const ProjectListItem: FC<Props> = (props) => {
  const {
    project,
    readonly,
    onOpenProject,
    onEditProject,
    onDeleteProject,
    onProjectDetails,
    onProjectSettings,
  } = props;

  const onOpen = () => onOpenProject(project);

  return (
    <BaseListItem
      menu={
        !readonly && (
          <ProjectListItemMenu
            project={project}
            onEditProject={onEditProject}
            onDeleteProject={onDeleteProject}
            onProjectDetails={onProjectDetails}
            onProjectSettings={onProjectSettings}
          />
        )
      }
      icon={<ArticleOutlinedIcon fontSize={'small'} />}
      title={getProjectTitle(project)}
      subtitle={getTrackerTitle(project.tracker)}
      onClick={onOpen}
    />
  );
};
