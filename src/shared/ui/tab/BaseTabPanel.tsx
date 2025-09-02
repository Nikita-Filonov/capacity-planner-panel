import Box from '@mui/material/Box';
import { FC, PropsWithChildren } from 'react';

type Props = {
  selected: boolean;
} & PropsWithChildren;

export const BaseTabPanel: FC<Props> = ({ selected, children }) => {
  return (
    <div role="tabpanel" hidden={!selected}>
      {selected && <Box sx={{ width: '100%', height: '100%' }}>{children}</Box>}
    </div>
  );
};
