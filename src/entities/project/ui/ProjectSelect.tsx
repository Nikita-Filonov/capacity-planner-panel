import type { Project, ProjectId } from '@/entities/project/types';
import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import { getProjectTitle } from '@/entities/project/libs';

type Props = {
  projects: Project[];
  disabled?: boolean;
  projectId: ProjectId | null;
  onSelectProjectId: (projectId: ProjectId | null) => void;
};

export const ProjectSelect: FC<Props> = (props) => {
  const { projects, disabled, projectId, onSelectProjectId } = props;

  const options = useMemo(
    () => [
      { title: 'Select project', value: 0 },
      ...projects.map((project) => ({
        title: getProjectTitle(project),
        value: project.id,
      })),
    ],
    [projects],
  );

  return (
    <BaseSelect<ProjectId>
      label={'Select project'}
      value={projectId}
      options={options}
      disabled={disabled}
      onSelect={onSelectProjectId}
      placeholder="Select project"
    />
  );
};
