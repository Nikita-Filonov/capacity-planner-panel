import { type FC, useMemo } from 'react';
import { BaseSelect } from '@/shared/ui/select';
import { TrackerFieldType } from '@/entities/role-tracker-rule/types';

type Props = {
  fieldType: TrackerFieldType | null;
  onSelectFieldType: (fieldType: TrackerFieldType | null) => void;
};

export const TrackerFieldTypeSelect: FC<Props> = (props) => {
  const { fieldType, onSelectFieldType } = props;

  const options = useMemo(
    () => [
      { title: 'Select filed type', value: null },
      { title: 'Assignee', value: TrackerFieldType.ASSIGNEE },
      { title: 'Estimate', value: TrackerFieldType.ESTIMATE },
    ],
    [],
  );

  return (
    <BaseSelect<TrackerFieldType>
      sx={{ mt: 3 }}
      label={'Select filed type'}
      value={fieldType}
      options={options}
      onSelect={onSelectFieldType}
      placeholder="Select filed type"
    />
  );
};
