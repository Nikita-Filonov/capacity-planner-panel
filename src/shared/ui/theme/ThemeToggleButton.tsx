import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import { useAppTheme } from '@/app/providers/theme';
import { BaseIconButton } from '@/shared/ui/button';

export const ThemeToggleButton = () => {
  const { mode, toggle } = useAppTheme();

  return (
    <BaseIconButton onClick={toggle}>
      {mode === 'dark' ? (
        <LightModeOutlined fontSize="small" />
      ) : (
        <DarkModeOutlined fontSize="small" />
      )}
    </BaseIconButton>
  );
};
