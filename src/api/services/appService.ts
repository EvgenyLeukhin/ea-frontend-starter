import axios, { AxiosError } from 'axios';
import config from 'config';

// login - types
type TLoginDataResponse = {
  data: string;
  ok: boolean;
};
type TLoginData = {
  success: boolean;
  data: string | null;
  error: AxiosError | null;
};

const appService = {
  // login - request
  async login(email: string, password: string): Promise<TLoginData> {
    try {
      const { data, status } = await axios.request<TLoginDataResponse>({
        url: `${config.host}/api/v1/user/auth`,
        method: 'POST',
        data: { username: email, password },

        // requset headers
        headers: {
          Accept: '*/*',
          'Content-Type': 'application/json',

          // Content-Length, Accept (на бэке должны быть такие заголовки как разрешенные)
          // 'Access-Control-Allow-Origin': '*', // из-за этого хэдера может возникать CORS
        },
      });

      return {
        success: status === 200,
        data: data?.data,
        error: null,
      };
    } catch (e: any) {
      return {
        success: false,
        data: null,
        error: e,
      };
    }
  },
};

export default appService;
