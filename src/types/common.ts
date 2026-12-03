export const empty = '—';

export enum ESortDirection {
  ASC = 'asc',
  DESC = 'desc',
}

export type TOption = {
  id: number | string;
  label: string;
};

export type TPagination = {
  limit: number;
  offset: number;
  count: number;
};

export type TMessageType = 'success' | 'error' | 'warning' | 'info';

export type TMessage = {
  text: string;
  type: TMessageType;
};
