import { Box, Divider, IconButton, Tooltip, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { alpha, styled } from '@mui/material/styles';
import { FC, type PropsWithChildren, ReactNode } from 'react';

type BodyProps = {
  hint?: ReactNode;
  text?: string | number;
  content?: ReactNode;
  placeholder?: string;
};

type HintProps = Pick<BodyProps, 'hint'> & PropsWithChildren;

type DetailsItem = {
  label: string;
  hidden?: boolean;
  copyText?: string;
} & BodyProps;

type Props = {
  items: DetailsItem[];
};

const Row = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '180px 1fr auto',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.25, 1.5),
  borderBottom: `1px solid ${theme.palette.divider}`,
  '&:last-of-type': { borderBottom: 'none' },
  '&:hover .copyBtn': {
    opacity: 1,
    backgroundColor: alpha(theme.palette.action.hover, 0.3),
  },
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
    alignItems: 'start',
    gap: theme.spacing(0.5),
  },
}));

const Label = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textTransform: 'uppercase',
  letterSpacing: 0.6,
  fontSize: theme.typography.caption.fontSize,
  fontWeight: 600,
}));

const Text = styled(Typography)({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

const Hint: FC<HintProps> = ({ hint, children }) => (
  <Box sx={{ minWidth: 0 }}>
    {hint ? (
      <Tooltip title={hint}>
        <span>{children}</span>
      </Tooltip>
    ) : (
      <span>{children}</span>
    )}
  </Box>
);

const Body = ({ text, hint, content, placeholder = '———' }: BodyProps) => {
  if (text !== undefined && text !== null) {
    return (
      <Hint hint={hint}>
        <Text>{text ?? placeholder}</Text>
      </Hint>
    );
  }

  if (content !== undefined && content !== null) {
    return <Hint hint={hint}>{content ?? placeholder}</Hint>;
  }

  return null;
};

export const DetailsView: FC<Props> = ({ items }) => {
  const onCopy = (text?: string) => async () => {
    if (text) {
      await navigator.clipboard?.writeText(text);
    }
  };

  return (
    <Box>
      <Divider sx={{ opacity: 0.6 }} />
      {items
        .filter((item) => !item.hidden)
        .map((item, index) => (
          <Row key={index}>
            <Label>{item.label}</Label>
            <Body
              hint={item.hint}
              text={item.text}
              content={item.content}
              placeholder={item.placeholder}
            />
            {item.copyText && (
              <IconButton size="small" onClick={onCopy(item.copyText)}>
                <ContentCopyIcon fontSize="inherit" />
              </IconButton>
            )}
          </Row>
        ))}
    </Box>
  );
};
