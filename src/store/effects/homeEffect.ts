import { Dispatch } from 'react';
import homeService from 'api/services/homeService';
import {
  setData,
  setError,
  setLoading,
  setMessage,
} from 'store/slices/homeSlice';

export const getHome = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(setLoading(true));

    try {
      const { data, success, error } = await homeService.getHome();

      if (success && data) {
        dispatch(setData(data));
        dispatch(setError(null));
      } else {
        dispatch(setError(error));
        dispatch(
          setMessage({
            type: 'error',
            text: 'Ошибка при получении данных главной страницы',
          }),
        );
      }
    } catch (error: any) {
      dispatch(setError(error));
      dispatch(
        setMessage({
          type: 'error',
          text: `Ошибка при получении данных главной страницы: ${error?.message}`,
        }),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
};
