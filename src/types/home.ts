import { TBaseState } from 'store/common';

export type THomeItem = {
  id: number;
  title: string;
};

export type THomeState = TBaseState & {
  data: THomeItem[];
};
