import { PayloadAction } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { TMessage } from 'types/common';

export type TBaseState = {
  loading: boolean;
  error: AxiosError<unknown, any> | null;
  message: TMessage | null;
};

export const baseState: TBaseState = {
  loading: false,
  error: null,
  message: null,
};

export const baseActions = {
  // setLoading
  setLoading(state: TBaseState, { payload }: PayloadAction<boolean>) {
    state.loading = payload;
  },

  // setError
  setError(
    state: TBaseState,
    { payload }: PayloadAction<AxiosError<unknown, any> | null>,
  ) {
    state.error = payload;
  },

  // setMessage
  setMessage(state: TBaseState, { payload }: PayloadAction<TMessage | null>) {
    state.message = payload;
  },
};
