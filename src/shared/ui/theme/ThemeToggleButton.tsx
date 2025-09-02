import { IconButton } from '@mui/material';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import { useAppTheme } from '@/app/providers/theme';

export const ThemeToggleButton = () => {
  const { mode, toggle } = useAppTheme();

  return (
    <IconButton size="small" onClick={toggle}>
      {mode === 'dark' ? (
        <LightModeOutlined fontSize="small" />
      ) : (
        <DarkModeOutlined fontSize="small" />
      )}
    </IconButton>
  );
};
