import { DetailsView } from '@/shared/ui/views';
import type { Project } from '@/entities/project/types';
import type { FC } from 'react';

type Props = {
  project: Project;
};

export const ProjectDetailsView: FC<Props> = ({ project }) => {
  return (
    <DetailsView
      items={[
        { label: 'ID', text: project.id, copyText: project.id.toString() },
        { label: 'Name', text: project.name, copyText: project.name },
        { label: 'Tracker', text: project.tracker, copyText: project.tracker },
      ]}
    />
  );
};
