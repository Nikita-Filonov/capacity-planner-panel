import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { WidgetView } from '@/shared/ui/views';
import { useAppNavigate } from '@/shared/routing/hooks';
import { PreviewRolesList } from '@/features/role/preview-roles/ui';

export const RolesPreviewWidget = () => {
  const { goRoles } = useAppNavigate();

  return (
    <WidgetView
      title={'Roles'}
      actions={[
        { icon: <OpenInNewIcon fontSize={'small'} />, onClick: goRoles },
      ]}
    >
      <PreviewRolesList />
    </WidgetView>
  );
};
