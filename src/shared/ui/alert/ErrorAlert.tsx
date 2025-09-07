import { FC, type PropsWithChildren } from 'react';
import { BaseAlert } from './BaseAlert';

export const ErrorAlert: FC<PropsWithChildren> = ({ children }) => {
  return <BaseAlert severity="error">{children}</BaseAlert>;
};
