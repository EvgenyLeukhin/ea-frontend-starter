import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { baseActions, baseState } from 'store/common';
import { ESliceNames } from 'types/app';
import { TSecondItem, TSecondState } from 'types/second';

const initialState: TSecondState = {
  ...baseState,
  data: [],
};

const secondSlice = createSlice({
  name: ESliceNames.SECOND,
  initialState,
  reducers: {
    ...baseActions,

    resetState(state) {
      state.data = [];
      state.message = null;
      state.error = null;
    },

    setData(state, { payload }: PayloadAction<TSecondItem[]>) {
      state.data = payload;
    },
  },
});

export const secondReducer = secondSlice.reducer;

export const { setLoading, setError, setMessage, setData, resetState } =
  secondSlice.actions;
