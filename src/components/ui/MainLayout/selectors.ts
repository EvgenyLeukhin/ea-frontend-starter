import { TStore } from 'store';

export const selectIsPagesLoading = (store: TStore) =>
  store.home.loading || store.second.loading || store.third.loading;

export const selectPagesError = (store: TStore) =>
  store.home.error || store.second.error || store.third.error;
