import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ESliceNames, TAppState, TAuthData } from 'types/app';
import { baseActions, baseState } from 'store/common';
import {
  getSystemThemeMode,
  ThemeMode,
} from 'contexts/mui-theme/themeMode';

const initialState: TAppState = {
  ...baseState,

  // app
  isLogined: false,
  authData: null,
  isSidebarToggled: false,
  themeMode: getSystemThemeMode(),
};

const appSlice = createSlice({
  name: ESliceNames.APP,
  initialState,
  reducers: {
    ...baseActions,

    // resetAuthState
    resetAuthState(state) {
      state.isLogined = false;
      state.authData = null;
    },

    // setIsLogined
    setIsLogined(state, { payload }: PayloadAction<boolean>) {
      state.isLogined = payload;
    },

    // setAuthData
    setAuthData(state, { payload }: PayloadAction<TAuthData | null>) {
      state.authData = payload;
    },

    // toggleSidebar
    toggleSidebar(state) {
      state.isSidebarToggled = !state.isSidebarToggled;
    },

    // logout
    logout(state) {
      state.authData = null;
      state.isLogined = false;
    },

    // setThemeMode
    setThemeMode(state, { payload }: PayloadAction<ThemeMode>) {
      state.themeMode = payload;
    },
  },
});

export const appReducer = appSlice.reducer;

export const {
  // common
  setLoading,
  setError,
  setMessage,

  // app
  resetAuthState,
  setIsLogined,
  setAuthData,
  toggleSidebar,
  logout,
  setThemeMode,
} = appSlice.actions;
