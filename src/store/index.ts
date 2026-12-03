// импотируем необходимое из библиотек
import { configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import persistedRootReducer from './slices';
import { useDispatch, useSelector } from 'react-redux';

export const store = configureStore({
  reducer: persistedRootReducer,

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      // Увеличиваем порог предупреждения для ImmutableStateInvariantMiddleware
      // чтобы избежать предупреждений при больших состояниях
      immutableCheck: {
        warnAfter: 128, // Увеличиваем с 32ms до 128ms
      },
    }),
});

export type TStore = ReturnType<typeof store.getState>;

// создаем набор ключей всех названий слайсов за исключением '_persist'
export type TStoreKeys = Exclude<keyof TStore, '_persist'>;

// useAppSelector
export const useAppSelector = useSelector.withTypes<TStore>();

// useAppDispatch
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
