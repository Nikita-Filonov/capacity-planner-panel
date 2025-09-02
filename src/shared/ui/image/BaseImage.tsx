import { CSSProperties, FC } from 'react';

type Props = {
  src: string;
  style?: CSSProperties;
  width: number;
  height: number;
};

export const BaseImage: FC<Props> = ({ src, style, width, height }) => {
  return <img src={src} alt={src} style={{ width, height, ...style }} />;
};
