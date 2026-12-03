import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import { Provider } from 'react-redux';
import { store } from 'store';

interface ReduxContextProps {
  children: React.ReactNode;
}

const ReduxContext: React.FC<ReduxContextProps> = ({ children }) => {
  let persistor = persistStore(store);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>{children}</PersistGate>
    </Provider>
  );
};

export default ReduxContext;
