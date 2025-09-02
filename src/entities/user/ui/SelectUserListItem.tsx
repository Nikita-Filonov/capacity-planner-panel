import { BaseListItem } from '@/shared/ui/list-item';
import { BaseListItemCheckbox } from '@/shared/ui/checkbox';
import type { SimpleUser } from '@/entities/user/types';
import type { FC } from 'react';
import { getUserTitle } from '@/entities/user/libs';

type Props = {
  user: SimpleUser;
  selected: boolean;
  onSelectUser: (user: SimpleUser) => void;
};

export const SelectUserListItem: FC<Props> = (props) => {
  const { user, selected, onSelectUser } = props;

  const onSelect = () => onSelectUser(user);

  return (
    <BaseListItem
      icon={<BaseListItemCheckbox selected={selected} onSelect={onSelect} />}
      title={getUserTitle(user)}
      subtitle={user.role.name}
      onClick={onSelect}
    />
  );
};
