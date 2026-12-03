export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
}

export const getSystemThemeMode = (): ThemeMode => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  return prefersDark ? ThemeMode.DARK : ThemeMode.LIGHT;
};
