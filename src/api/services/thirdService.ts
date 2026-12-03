import httpClient from 'api/httpClient';
import { AxiosError } from 'axios';
import { TThirdItem } from 'types/third';

type TGetThirdResponse = {
  ok: boolean;
  data: TThirdItem[];
};

type TGetThird = {
  success: boolean;
  data: TThirdItem[] | null;
  error: AxiosError | null;
};

const thirdService = {
  async getThird(): Promise<TGetThird> {
    try {
      const { status, data } = await httpClient.request<TGetThirdResponse>({
        method: 'GET',
        url: '/third',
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

export default thirdService;
