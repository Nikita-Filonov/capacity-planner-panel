import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Menu } from '@mui/material';
import { FC, Fragment, PropsWithChildren, ReactNode } from 'react';
import { BaseIconButton } from '@/shared/ui/button';

type Props = {
  icon?: ReactNode;
  menu: null | HTMLElement;
  setMenu: (menu: null | HTMLElement) => void;
} & PropsWithChildren;

export const BaseMenu: FC<Props> = (props) => {
  const { icon, menu, setMenu, children } = props;

  const onOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setMenu(event.currentTarget);
  };

  const onClose = () => setMenu(null);

  return (
    <Fragment>
      <BaseIconButton onClick={onOpen}>
        {icon || <MoreHorizIcon fontSize={'small'} />}
      </BaseIconButton>
      <Menu
        anchorEl={menu}
        open={Boolean(menu)}
        onClose={onClose}
        disableScrollLock={true}
      >
        {children}
      </Menu>
    </Fragment>
  );
};
