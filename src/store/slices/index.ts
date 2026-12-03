import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import { appReducer } from './appSlice';
import { homeReducer } from './homeSlice';
import { secondReducer } from './secondSlice';
import { thirdReducer } from './thirdSlice';
import { ESliceNames } from 'types/app';

const rootReducer = combineReducers({
  app: appReducer,
  home: homeReducer,
  second: secondReducer,
  third: thirdReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: [ESliceNames.APP],
  blacklist: [ESliceNames.HOME, ESliceNames.SECOND, ESliceNames.THIRD],
};

const persistedRootReducer = persistReducer(
  persistConfig,
  (state: any, action: any) => {
    if (action.type === 'RESET_STORE') {
      storage.removeItem('persist:root');
      return undefined;
    }

    return rootReducer(state, action);
  },
);

export default persistedRootReducer;
