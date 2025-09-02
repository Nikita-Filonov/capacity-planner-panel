import { BaseSelect } from '@/shared/ui/select';
import { Tracker } from '@/shared/constants';
import { type FC, useMemo } from 'react';

type Props = {
  tracker: Tracker | null;
  onSelectTracker: (tracker: Tracker | null) => void;
};

export const TrackerSelect: FC<Props> = ({ tracker, onSelectTracker }) => {
  const options = useMemo(
    () => [
      { title: 'Select tracker', value: null },
      { title: 'Jira', value: Tracker.JIRA },
    ],
    [],
  );

  return (
    <BaseSelect<Tracker>
      sx={{ mt: 3 }}
      label={'Tracker'}
      value={tracker}
      options={options}
      onSelect={onSelectTracker}
    />
  );
};
