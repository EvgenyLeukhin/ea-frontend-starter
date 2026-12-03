import { Dispatch } from 'react';
import secondService from 'api/services/secondService';
import {
  setData,
  setError,
  setLoading,
  setMessage,
} from 'store/slices/secondSlice';

export const getSecond = () => {
  return async function (dispatch: Dispatch<any>) {
    dispatch(setLoading(true));

    try {
      const { data, success, error } = await secondService.getSecond();

      if (success && data) {
        dispatch(setData(data));
        dispatch(setError(null));
      } else {
        dispatch(setError(error));
        dispatch(
          setMessage({
            type: 'error',
            text: 'Ошибка при получении данных страницы Second',
          }),
        );
      }
    } catch (error: any) {
      dispatch(setError(error));
      dispatch(
        setMessage({
          type: 'error',
          text: `Ошибка при получении данных страницы Second: ${error?.message}`,
        }),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
};
