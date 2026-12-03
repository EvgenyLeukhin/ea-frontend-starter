import { createTheme, type PaletteOptions } from '@mui/material/styles';
import {
  darkThemeColors,
  lightThemeColors,
  EStatusColors,
  white,
  black,
  lightLoginGradient,
  darkLoginGradient,
} from './colors';
import './types';

const sharedPalette: PaletteOptions = {
  primary: {
    main: EStatusColors.PRIMARY,
    contrastText: white,
  },
  secondary: {
    main: EStatusColors.SECONDARY,
    contrastText: white,
  },
  success: {
    main: EStatusColors.SUCCESS,
  },
  warning: {
    main: EStatusColors.WARNING,
  },
  error: {
    main: EStatusColors.ERROR,
  },
  info: {
    main: EStatusColors.INFO,
  },
  shadow: {
    main: black,
  },
};

const lightPalette: PaletteOptions = {
  ...sharedPalette,
  background: {
    default: lightThemeColors.background,
    paper: lightThemeColors.paper,
  },
  text: {
    primary: lightThemeColors.textPrimary,
    secondary: lightThemeColors.textSecondary,
  },
  divider: lightThemeColors.divider,
  sidebar: {
    background: lightThemeColors.sidebarBg,
    text: lightThemeColors.sidebarText,
    textHover: lightThemeColors.sidebarTextHover,
  },
  decoration: {
    gradient: lightLoginGradient,
  },
};

const darkPalette: PaletteOptions = {
  ...sharedPalette,
  background: {
    default: darkThemeColors.background,
    paper: darkThemeColors.paper,
  },
  text: {
    primary: darkThemeColors.textPrimary,
    secondary: darkThemeColors.textSecondary,
  },
  divider: darkThemeColors.divider,
  sidebar: {
    background: darkThemeColors.sidebarBg,
    text: darkThemeColors.sidebarText,
    textHover: darkThemeColors.sidebarTextHover,
  },
  decoration: {
    gradient: darkLoginGradient,
  },
};

const fontFamily = [
  'Nunito Sans',
  'SB Sans Interface',
  'Roboto',
  'Arial',
  'sans-serif',
].join(',');

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data',
  },
  defaultColorScheme: 'dark',
  colorSchemes: {
    light: { palette: lightPalette },
    dark: { palette: darkPalette },
  },
  typography: {
    fontFamily,
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 230,
      standard: 230,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'medium' },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;
