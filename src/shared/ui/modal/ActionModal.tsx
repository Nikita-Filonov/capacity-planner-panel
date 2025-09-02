import { BaseModal, BaseModalProps } from './BaseModal';
import { FC } from 'react';
import Typography from '@mui/material/Typography';

type Props = Omit<BaseModalProps, 'children'>;

export const ActionModal: FC<Props> = (props) => {
  return (
    <BaseModal {...props}>
      <Typography>
        This action is irreversible and cannot be undone. Are you sure you want
        to proceed?
      </Typography>
    </BaseModal>
  );
};
