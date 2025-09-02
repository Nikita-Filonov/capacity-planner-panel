import { SvgIcon, SvgIconProps } from '@mui/material';
import JiraSvg from './jira.svg?react';

export const JiraIcon = (props: SvgIconProps) => (
  <SvgIcon component={JiraSvg} inheritViewBox fontSize="small" {...props} />
);
