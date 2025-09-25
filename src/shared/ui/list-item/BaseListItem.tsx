import {
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
} from '@mui/material';
import { FC, ReactNode } from 'react';
import { BaseListItemText } from './BaseListItemText';

type Props = {
  menu?: ReactNode;
  icon?: ReactNode;
  dense?: boolean;
  title?: ReactNode;
  label?: ReactNode;
  avatar?: ReactNode;
  disabled?: boolean;
  subtitle?: string;
  selected?: boolean;
  onClick?: () => void;
};

export const BaseListItem: FC<Props> = (props) => {
  const {
    menu,
    icon,
    dense = false,
    label,
    avatar,
    title,
    subtitle,
    disabled,
    selected,
    onClick,
  } = props;

  return (
    <ListItem
      dense={dense}
      secondaryAction={menu}
      divider
      disableGutters
      sx={{ pr: 0 }}
    >
      <ListItemButton selected={selected} disabled={disabled} onClick={onClick}>
        {icon && <ListItemIcon>{icon}</ListItemIcon>}
        {avatar && <ListItemAvatar>{avatar}</ListItemAvatar>}
        <BaseListItemText title={title} subtitle={subtitle} />
        {label}
      </ListItemButton>
    </ListItem>
  );
};
