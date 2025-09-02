import { SvgIcon, SvgIconProps } from '@mui/material';
import SlackSvg from './slack.svg?react';

export const SlackIcon = (props: SvgIconProps) => (
  <SvgIcon
    sx={{ width: 15, height: 15 }}
    fontSize="small"
    component={SlackSvg}
    inheritViewBox
    {...props}
  />
);
