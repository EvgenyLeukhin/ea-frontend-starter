import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    sidebar: {
      background: string;
      text: string;
      textHover: string;
    };
    decoration: {
      gradient: string;
    };
    shadow: {
      main: string;
    };
  }

  interface PaletteOptions {
    sidebar?: {
      background?: string;
      text?: string;
      textHover?: string;
    };
    decoration?: {
      gradient?: string;
    };
    shadow?: {
      main?: string;
    };
  }
}
