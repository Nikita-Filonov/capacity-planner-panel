import { type FC } from 'react';
import { BaseList } from '@/shared/ui/list';
import { ProjectListItem } from '@/entities/project/ui';
import type { Project } from '@/entities/project/types';

type Props = {
  loading: boolean;
  readonly?: boolean;
  projects: Project[];
  onOpenProject: (project: Project) => void;
  onEditProject?: (project: Project) => void;
  onDeleteProject?: (project: Project) => void;
  onProjectDetails?: (project: Project) => void;
  onProjectSettings?: (project: Project) => void;
};

export const ProjectsList: FC<Props> = (props) => {
  const {
    loading,
    readonly,
    projects,
    onOpenProject,
    onEditProject,
    onDeleteProject,
    onProjectDetails,
    onProjectSettings,
  } = props;

  return (
    <BaseList entity={'projects'} length={projects.length} loading={loading}>
      {projects.map((project, index) => (
        <ProjectListItem
          key={index}
          project={project}
          readonly={readonly}
          onOpenProject={onOpenProject}
          onEditProject={onEditProject}
          onDeleteProject={onDeleteProject}
          onProjectDetails={onProjectDetails}
          onProjectSettings={onProjectSettings}
        />
      ))}
    </BaseList>
  );
};
