import type { FC } from 'react';
import { Tracker } from '@/shared/constants';
import { JiraIcon } from '@/shared/ui/icon';
import type { SvgIconProps } from '@mui/material';
import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';

type Props = { tracker?: Tracker } & SvgIconProps;

export const TrackerIcon: FC<Props> = ({ tracker, ...props }) => {
  switch (tracker) {
    case Tracker.JIRA:
      return <JiraIcon fontSize={'small'} {...props} />;
    default:
      return <TodayOutlinedIcon fontSize={'small'} />;
  }
};
