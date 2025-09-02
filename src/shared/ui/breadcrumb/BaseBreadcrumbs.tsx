import { Breadcrumbs, Link as LibLink } from '@mui/material';
import { Link } from 'react-router-dom';
import type { FC } from 'react';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

type BreadcrumbItem = {
  to: string;
  label: string;
};

type Props = {
  items: BreadcrumbItem[];
};

export const BaseBreadcrumbs: FC<Props> = ({ items }) => {
  return (
    <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
      {items.map((item, index) => (
        <LibLink
          to={item.to}
          key={index}
          color="inherit"
          underline="hover"
          component={Link}
        >
          {item.label}
        </LibLink>
      ))}
    </Breadcrumbs>
  );
};
