export const white = '#ffffff';
export const black = '#121212';

const accentColor = '#f0c48a';

// sidebar
const sidebarBg = '#3a2a22';
const sidebarText = '#d7c4b0';
const sidebarTextHover = '#f4ece3';

export enum EStatusColors {
  PRIMARY = accentColor,
  SECONDARY = '#8b5e3c',
  SUCCESS = '#6e8f55',
  WARNING = '#d4922f',
  ERROR = '#c4543c',
  INFO = '#6d7f8c',
}

export const lightThemeColors = {
  background: '#f6efe6',
  paper: '#fffaf4',
  textPrimary: sidebarBg,
  textSecondary: '#8a6f5e',
  divider: 'rgba(58, 42, 34, 0.12)',

  // sidebar light
  sidebarBg,
  sidebarText,
  sidebarTextHover,
} as const;

export const darkThemeColors = {
  background: '#241912',
  paper: '#463428',
  textPrimary: '#f4ece3',
  textSecondary: 'rgba(215, 196, 176, 0.72)',
  divider: 'rgba(215, 196, 176, 0.16)',

  // sidebar dark
  sidebarBg,
  sidebarText,
  sidebarTextHover,
} as const;

export const lightLoginGradient = [
  'linear-gradient(30deg',
  '#8b5e3c 18%',
  '#d4922f 40%',
  '#f0c48a 62%',
  '#f4ece3 84%)',
].join(', ');

export const darkLoginGradient = [
  'linear-gradient(30deg',
  '#241912 16%',
  '#463428 38%',
  '#8b5e3c 60%',
  '#d4922f 82%)',
].join(', ');
