import { useEffect } from 'react';
import { ThemeProvider, useColorScheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from 'contexts/mui-theme/theme';
import { getSystemThemeMode, ThemeMode } from 'contexts/mui-theme/themeMode';
import { useAppSelector } from 'store';

type TProps = {
  children: React.ReactNode;
};

type TThemeModeSyncProps = {
  themeMode: ThemeMode;
};

const ThemeModeSync: React.FC<TThemeModeSyncProps> = ({ themeMode }) => {
  const { mode, setMode } = useColorScheme();

  useEffect(() => {
    if (!setMode || mode === themeMode) {
      return;
    }

    setMode(themeMode);
  }, [mode, setMode, themeMode]);

  return null;
};

const MuiThemeContext: React.FC<TProps> = ({ children }) => {
  const themeMode =
    useAppSelector(store => store.app.themeMode) ?? getSystemThemeMode();

  return (
    <ThemeProvider
      theme={theme}
      defaultMode={themeMode}
      disableTransitionOnChange
    >
      <CssBaseline />
      <ThemeModeSync themeMode={themeMode} />
      {children}
    </ThemeProvider>
  );
};

export default MuiThemeContext;
