import { TBaseState } from 'store/common';
import { ThemeMode } from 'contexts/mui-theme/themeMode';

export enum ERouteNames {
  LOGIN = 'login',
  NOT_FOUND = 'not-found',

  HOME = 'home',
  SECOND = 'second',
  THIRD = 'third',
}

export enum EPageTitles {
  LOGIN = 'Вход',
  NOT_FOUND = 'Не найдено',

  HOME = 'Главная',
  SECOND = 'Second',
  THIRD = 'Third',
}

export enum ESliceNames {
  APP = 'app',

  HOME = ERouteNames.HOME,
  SECOND = ERouteNames.SECOND,
  THIRD = ERouteNames.THIRD,
}

export type TAuthData = {
  token: string | null;
  userEmail: string;
  login: string;
  loginDate: string;
};

export type TAppState = TBaseState & {
  isLogined: boolean;
  authData: TAuthData | null;
  isSidebarToggled: boolean;
  themeMode: ThemeMode;
};
