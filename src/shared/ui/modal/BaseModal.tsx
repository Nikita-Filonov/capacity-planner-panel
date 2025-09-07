import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { FC, type PropsWithChildren } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import {
  type ActionItem,
  ActionsView,
  HeaderView,
  LoadingView,
} from '@/shared/ui/views';
import { BaseButton } from '@/shared/ui/button';

export type BaseModalProps = {
  title: string;
  modal: boolean;
  loading?: boolean;
  actions?: ActionItem[];
  onClose?: () => void;
  setModal: (modal: boolean) => void;
  onConfirm?: () => void;
  confirmLoading?: boolean;
  confirmDisabled?: boolean;
} & PropsWithChildren;

export const BaseModal: FC<BaseModalProps> = (props) => {
  const {
    title,
    modal,
    loading,
    actions,
    onClose,
    setModal,
    children,
    onConfirm,
    confirmLoading,
    confirmDisabled,
  } = props;

  const onCloseInternal = () => {
    onClose?.();
    setModal(false);
  };

  return (
    <Dialog open={modal} onClose={onCloseInternal} scroll={'paper'} fullWidth>
      <HeaderView
        title={<DialogTitle>{title}</DialogTitle>}
        right={
          <ActionsView
            items={[
              ...(actions || []),
              {
                sx: { mr: 1.5 },
                icon: <CloseIcon fontSize={'small'} />,
                onClick: onCloseInternal,
              },
            ]}
          />
        }
      />
      <DialogContent dividers={true}>
        {loading ? <LoadingView sx={{ height: 300 }} /> : children}
      </DialogContent>
      <DialogActions sx={{ pr: 1 }}>
        <BaseButton onClick={onCloseInternal}>Cancel</BaseButton>
        {onConfirm && (
          <BaseButton
            loading={confirmLoading}
            disabled={confirmDisabled}
            onClick={onConfirm}
          >
            Confirm
          </BaseButton>
        )}
      </DialogActions>
    </Dialog>
  );
};
