import { TBaseState } from 'store/common';

export type TThirdItem = {
  id: number;
  title: string;
};

export type TThirdState = TBaseState & {
  data: TThirdItem[];
};
