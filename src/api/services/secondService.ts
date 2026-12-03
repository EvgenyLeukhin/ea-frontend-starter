import httpClient from 'api/httpClient';
import { AxiosError } from 'axios';
import { TSecondItem } from 'types/second';

type TGetSecondResponse = {
  ok: boolean;
  data: TSecondItem[];
};

type TGetSecond = {
  success: boolean;
  data: TSecondItem[] | null;
  error: AxiosError | null;
};

const secondService = {
  async getSecond(): Promise<TGetSecond> {
    try {
      const { status, data } = await httpClient.request<TGetSecondResponse>({
        method: 'GET',
        url: '/second',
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

export default secondService;
