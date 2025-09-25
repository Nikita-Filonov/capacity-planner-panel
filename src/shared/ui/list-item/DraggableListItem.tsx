import {
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
} from '@mui/material';
import { FC, ReactNode } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { BaseListItemText } from './BaseListItemText';

type Props = {
  id: string;
  data?: Record<string, unknown>;
  menu?: ReactNode;
  icon?: ReactNode;
  dense?: boolean;
  title?: ReactNode;
  label?: ReactNode;
  avatar?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  subtitle?: string;
  selected?: boolean;
};

export const DraggableListItem: FC<Props> = (props) => {
  const {
    id,
    data,
    menu,
    icon,
    dense = false,
    title,
    label,
    avatar,
    onClick,
    subtitle,
    disabled,
    selected,
  } = props;
  const draggable = useDraggable({ id, data });

  const draggableStyle = {
    cursor: 'grab',
    opacity: draggable.isDragging ? 0.5 : 1,
    transform: draggable.transform
      ? `translate3d(${draggable.transform.x}px, ${draggable.transform.y}px, 0)`
      : undefined,
  } as const;

  return (
    <ListItem
      sx={[{ pr: 0 }, draggableStyle]}
      ref={draggable.setNodeRef}
      dense={dense}
      divider
      disableGutters
      secondaryAction={menu}
      {...draggable.listeners}
      {...draggable.attributes}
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
