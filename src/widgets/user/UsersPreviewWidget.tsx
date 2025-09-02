import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { WidgetView } from '@/shared/ui/views';
import { useAppNavigate } from '@/shared/routing/hooks';
import { PreviewUsersList } from '@/features/user/preview-users/ui';

export const UsersPreviewWidget = () => {
  const { goUsers } = useAppNavigate();

  return (
    <WidgetView
      title={'Users'}
      actions={[
        { icon: <OpenInNewIcon fontSize={'small'} />, onClick: goUsers },
      ]}
    >
      <PreviewUsersList />
    </WidgetView>
  );
};
