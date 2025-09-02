import { Avatar } from '@mui/material';
import type { FC, PropsWithChildren } from 'react';

type Props = PropsWithChildren;

export const BaseAvatar: FC<Props> = ({ children }) => {
  return <Avatar>{children}</Avatar>;
};
