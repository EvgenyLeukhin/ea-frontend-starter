import { Dispatch } from 'react';
import thirdService from 'api/services/thirdService';
import {
  setData,
  setError,
  setLoading,
  setMessage,
} from 'store/slices/thirdSlice';

export const getThird = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(setLoading(true));

    try {
      const { data, success, error } = await thirdService.getThird();

      if (success && data) {
        dispatch(setData(data));
        dispatch(setError(null));
      } else {
        dispatch(setError(error));
        dispatch(
          setMessage({
            type: 'error',
            text: 'Ошибка при получении данных страницы Third',
          }),
        );
      }
    } catch (error: any) {
      dispatch(setError(error));
      dispatch(
        setMessage({
          type: 'error',
          text: `Ошибка при получении данных страницы Third: ${error?.message}`,
        }),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
};
