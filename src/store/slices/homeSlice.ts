import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { baseActions, baseState } from 'store/common';
import { ESliceNames } from 'types/app';
import { THomeItem, THomeState } from 'types/home';

const initialState: THomeState = {
  ...baseState,
  data: [],
};

const homeSlice = createSlice({
  name: ESliceNames.HOME,
  initialState,
  reducers: {
    ...baseActions,

    resetState(state) {
      state.data = [];
      state.message = null;
      state.error = null;
    },

    setData(state, { payload }: PayloadAction<THomeItem[]>) {
      state.data = payload;
    },
  },
});

export const homeReducer = homeSlice.reducer;

export const { setLoading, setError, setMessage, setData, resetState } =
  homeSlice.actions;
