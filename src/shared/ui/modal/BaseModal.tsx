import {
  Breakpoint,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  SxProps,
  Theme,
} from '@mui/material';
import { FC, ReactNode } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import {
  type ActionItem,
  ActionsView,
  HeaderView,
  LoadingView,
} from '@/shared/ui/views';
import { BaseButton } from '@/shared/ui/button';

export type BaseModalProps = {
  children: ReactNode;
  title: string;
  modal: boolean;
  setModal: (modal: boolean) => void;
  maxWidth?: Breakpoint;
  actions?: ActionItem[];
  onCancel?: () => void;
  onConfirm?: () => void;
  loading?: boolean;
  contentSx?: SxProps<Theme>;
  fullScreen?: boolean;
  confirmLoading?: boolean;
  confirmDisabled?: boolean;
};

export const BaseModal: FC<BaseModalProps> = (props) => {
  const {
    children,
    title,
    modal,
    setModal,
    actions,
    maxWidth,
    onCancel,
    onConfirm,
    loading,
    contentSx,
    fullScreen,
    confirmLoading,
    confirmDisabled,
  } = props;

  const onClose = () => (onCancel ? onCancel() : setModal(false));

  return (
    <Dialog
      open={modal}
      onClose={onClose}
      scroll={'paper'}
      fullWidth
      maxWidth={maxWidth}
      fullScreen={fullScreen}
    >
      <HeaderView
        title={<DialogTitle>{title}</DialogTitle>}
        right={
          <ActionsView
            items={[
              ...(actions || []),
              {
                sx: { mr: 1.5 },
                icon: <CloseIcon fontSize={'small'} />,
                onClick: onClose,
              },
            ]}
          />
        }
      />
      <DialogContent dividers={true} sx={contentSx}>
        {loading ? <LoadingView sx={{ height: 300 }} /> : children}
      </DialogContent>
      <DialogActions sx={{ pr: 1 }}>
        <BaseButton onClick={onClose}>Cancel</BaseButton>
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
