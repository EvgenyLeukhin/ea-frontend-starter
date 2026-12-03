import { Dispatch } from 'react';
import { AUTH_TIMEOUT } from 'config';
import appService from 'api/services/appService';
import {
  resetAuthState,
  setAuthData,
  setError,
  setIsLogined,
  setLoading,
  setMessage,
} from 'store/slices/appSlice';
import {
  setError as setErrorHome,
  setMessage as setMessageHome,
} from 'store/slices/homeSlice';
import {
  setError as setErrorSecond,
  setMessage as setMessageSecond,
} from 'store/slices/secondSlice';
import {
  setError as setErrorThird,
  setMessage as setMessageThird,
} from 'store/slices/thirdSlice';

export const login = (email: string, password: string) => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(resetAuthState());
    dispatch(setLoading(true));

    try {
      const { success, data, error } = await appService.login(email, password);

      if (success) {
        dispatch(setIsLogined(true));
        dispatch(setMessage({ type: 'success', text: 'Успешная авторизация' }));
        dispatch(setError(null));

        if (data) {
          setTimeout(() => {
            dispatch(setLoading(false));
            dispatch(clearAllMessages());
            dispatch(clearAllErrors());

            dispatch(
              setAuthData({
                token: data,
                userEmail: email,
                login: email.split('@')[0],
                loginDate: new Date().toISOString(),
              }),
            );
          }, AUTH_TIMEOUT * 1.5);
        }
      }

      if (error) {
        dispatch(setLoading(false));
        dispatch(
          setMessage({
            type: 'error',
            text: `Ошибка авторизации: ${error.message}`,
          }),
        );
        dispatch(setError(error));
      }
    } catch (error: any) {
      dispatch(setLoading(false));
      dispatch(
        setMessage({
          type: 'error',
          text: `Ошибка авторизации: ${error?.message}`,
        }),
      );
      dispatch(setError(error));
    }
  };
};

export const logout = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(resetAuthState());
  };
};

export const clearAllMessages = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(setMessageHome(null));
    dispatch(setMessageSecond(null));
    dispatch(setMessageThird(null));
  };
};

export const clearAllErrors = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(setErrorHome(null));
    dispatch(setErrorSecond(null));
    dispatch(setErrorThird(null));
  };
};
