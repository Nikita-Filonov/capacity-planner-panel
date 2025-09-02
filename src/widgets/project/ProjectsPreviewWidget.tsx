import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { WidgetView } from '@/shared/ui/views';
import { useAppNavigate } from '@/shared/routing/hooks';
import { PreviewProjectsList } from '@/features/project/preview-projects/ui';

export const ProjectsPreviewWidget = () => {
  const { goProjects } = useAppNavigate();

  return (
    <WidgetView
      title={'Projects'}
      actions={[
        { icon: <OpenInNewIcon fontSize={'small'} />, onClick: goProjects },
      ]}
    >
      <PreviewProjectsList />
    </WidgetView>
  );
};
