import type { SimpleUser, UserId } from '@/entities/user/types';
import { type FC, useMemo } from 'react';
import { SelectUserListItem } from './SelectUserListItem';
import { BaseList } from '../../../shared/ui/list';

type Props = {
  users: SimpleUser[];
  selectedUsers: UserId[];
  onSelectUsers: (users: UserId[]) => void;
};

export const SelectUsersView: FC<Props> = (props) => {
  const { users, selectedUsers, onSelectUsers } = props;
  const selected = useMemo(() => new Set(selectedUsers), [selectedUsers]);

  const onSelect = (user: SimpleUser) => {
    const next = new Set(selected);
    if (next.has(user.id)) {
      next.delete(user.id);
    } else {
      next.add(user.id);
    }

    onSelectUsers(Array.from(next));
  };

  return (
    <BaseList entity={'users'} length={users.length}>
      {users.map((user) => (
        <SelectUserListItem
          key={user.id}
          user={user}
          selected={selected.has(user.id)}
          onSelectUser={onSelect}
        />
      ))}
    </BaseList>
  );
};
