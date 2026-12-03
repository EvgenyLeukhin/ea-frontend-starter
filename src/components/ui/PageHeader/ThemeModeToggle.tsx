// mui
import { IconButton, Tooltip } from '@mui/material';

// icons
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

// store
import { setThemeMode } from 'store/slices/appSlice';
import { useAppDispatch, useAppSelector } from 'store';

// contexts
import { getSystemThemeMode, ThemeMode } from 'contexts/mui-theme/themeMode';

// styles
import styles from './PageHeader.module.scss';

const ThemeModeToggle = () => {
  const dispatch = useAppDispatch();
  const themeMode =
    useAppSelector(store => store.app.themeMode) ?? getSystemThemeMode();
  const isDarkTheme = themeMode === ThemeMode.DARK;
  const tooltipLabel = `Переключиться на ${isDarkTheme ? 'светлую' : 'тёмную'} тему`;
  const ThemeIcon = isDarkTheme ? DarkModeOutlinedIcon : LightModeOutlinedIcon;

  const handleToggleTheme = () => {
    dispatch(setThemeMode(isDarkTheme ? ThemeMode.LIGHT : ThemeMode.DARK));
  };

  return (
    <Tooltip
      disableInteractive
      placement='bottom-end'
      title={tooltipLabel}
      slotProps={{
        tooltip: {
          style: { whiteSpace: 'nowrap' },
        },
      }}
    >
      <IconButton
        component='button'
        type='button'
        aria-label='Переключиться на тёмную или светлую тему'
        aria-pressed={isDarkTheme}
        onClick={handleToggleTheme}
        className={styles.PageHeader__themeToggle}
      >
        <ThemeIcon className={styles.PageHeader__themeIcon} />
      </IconButton>
    </Tooltip>
  );
};

export default ThemeModeToggle;
