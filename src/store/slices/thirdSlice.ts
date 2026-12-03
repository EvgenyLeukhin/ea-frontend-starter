import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { baseActions, baseState } from 'store/common';
import { ESliceNames } from 'types/app';
import { TThirdItem, TThirdState } from 'types/third';

const initialState: TThirdState = {
  ...baseState,
  data: [],
};

const thirdSlice = createSlice({
  name: ESliceNames.THIRD,
  initialState,
  reducers: {
    ...baseActions,

    resetState(state) {
      state.data = [];
      state.message = null;
      state.error = null;
    },

    setData(state, { payload }: PayloadAction<TThirdItem[]>) {
      state.data = payload;
    },
  },
});

export const thirdReducer = thirdSlice.reducer;

export const { setLoading, setError, setMessage, setData, resetState } =
  thirdSlice.actions;
