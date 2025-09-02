import { ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { FC, ReactNode } from 'react';

type Props = {
  icon?: ReactNode;
  title: string;
  label?: ReactNode;
  onClick?: () => void | Promise<void>;
};

export const BaseMenuItem: FC<Props> = (props) => {
  const { icon, title, label, onClick } = props;

  return (
    <MenuItem onClick={onClick}>
      {icon && <ListItemIcon>{icon}</ListItemIcon>}
      <ListItemText>{title}</ListItemText>
      {label}
    </MenuItem>
  );
};
