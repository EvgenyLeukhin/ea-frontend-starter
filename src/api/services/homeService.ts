import httpClient from 'api/httpClient';
import { AxiosError } from 'axios';
import { THomeItem } from 'types/home';

type TGetHomeResponse = {
  ok: boolean;
  data: THomeItem[];
};

type TGetHome = {
  success: boolean;
  data: THomeItem[] | null;
  error: AxiosError | null;
};

const homeService = {
  async getHome(): Promise<TGetHome> {
    try {
      const { status, data } = await httpClient.request<TGetHomeResponse>({
        method: 'GET',
        url: '/home',
      });

      return {
        success: status === 200,
        data: data.data,
        error: null,
      };
    } catch (error: any) {
      return {
        success: false,
        data: null,
        error,
      };
    }
  },
};

export default homeService;
