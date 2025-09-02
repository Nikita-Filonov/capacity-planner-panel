import { BaseMenuItem } from './BaseMenuItem';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { FC } from 'react';

type Props = {
  onClick: () => void;
};

export const DetailsMenuItem: FC<Props> = ({ onClick }) => {
  return (
    <BaseMenuItem
      icon={<ArticleOutlinedIcon fontSize={'small'} />}
      title={'Details'}
      onClick={onClick}
    />
  );
};
