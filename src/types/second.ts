import { TBaseState } from 'store/common';

export type TSecondItem = {
  id: number;
  title: string;
};

export type TSecondState = TBaseState & {
  data: TSecondItem[];
};
