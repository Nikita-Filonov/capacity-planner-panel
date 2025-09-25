import { ListItemText } from '@mui/material';
import { type FC, ReactNode } from 'react';

type Props = {
  title: ReactNode;
  subtitle: ReactNode;
};

export const BaseListItemText: FC<Props> = ({ title, subtitle }) => {
  return (
    <ListItemText
      sx={{ pr: 1 }}
      primary={title}
      secondary={subtitle}
      slotProps={{
        primary: {
          sx: { textOverflow: 'ellipsis', overflow: 'hidden' },
          noWrap: true,
        },
      }}
    />
  );
};
