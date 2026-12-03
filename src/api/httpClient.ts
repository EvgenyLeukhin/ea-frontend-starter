import axios from 'axios';
import config from 'config';
import { store } from 'store';
import { logout, setMessage } from 'store/slices/appSlice';
import { AxiosError } from 'axios';
import { clearAllErrors, clearAllMessages } from 'store/effects/appEffect';

// используется для всех запросов кроме авторизации
const httpClient = axios.create({
  baseURL: `${config.host}/api/v1`,
  headers: {
    Accept: '*/*',
    'Content-Type': 'application/json',
    // 'Access-Control-Allow-Origin': '*', // чтобы не было CORS на бэке должно быть такое или строго указан localhost
  },

  // Конфигурация для параметров запроса, чтобы можно было использовать массивы в параметрах запроса
  // [CANCELLED, RESOLVED] --> statuses=CANCELLED&statuses=RESOLVED
  paramsSerializer: {
    indexes: null,
  },
});

// вставляем токен в заголовок Authorization при отправке запроса
httpClient.interceptors.request.use(config => {
  const token = store.getState().app.authData?.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// перехватчики ответов с сервера
httpClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    // ошибка авторизации или доступа
    if (error.response?.status === 401 || error?.response?.status === 403) {
      store.dispatch(
        setMessage({
          type: 'error',
          text: 'Токен авторизации истек. Пожалуйста, авторизуйтесь заново',
        }),
      );

      // разлогиниться через 1 секунду
      setTimeout(() => {
        store.dispatch(logout());

        // удалить все messages (так как после 401 или 403 останется error message от любого запроса)
        store.dispatch(clearAllMessages());
        store.dispatch(clearAllErrors());
      }, 1000);
    }

    // ошибка отсутствия подключения к интернету
    if (!error.response && !navigator.onLine) {
      store.dispatch(
        setMessage({
          type: 'error',
          text: 'Отсутствует подключение к интернету',
        }),
      );
    }

    // когда сервер не отвечает
    if (!error.response) {
      store.dispatch(setMessage({ type: 'error', text: 'Сервер недоступен' }));
    }

    return Promise.reject(error);
  },
);

export default httpClient;
