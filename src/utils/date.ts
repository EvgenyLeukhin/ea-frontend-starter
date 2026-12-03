import { DateValidationError } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { empty } from 'types/common';

export const DATE_FULL_FORMAT = 'DD.MM.YYYY HH:mm:ss';
export const FORMAT_TYPE = 'DD.MM.YYYY';
export const FORMAT_TYPE_SERVER = 'YYYY-MM-DD';

export const formatDate = (value: string) => {
  if (!value) {
    return empty;
  }

  const date = dayjs(value);

  return date.isValid() ? date.format(DATE_FULL_FORMAT) : value;
};

export const datesErrorTextRu: Record<
  Exclude<DateValidationError, null | undefined>,
  string
> = {
  invalidDate: 'Неверный формат даты',
  disableFuture: 'Дата не может быть в будущем',
  disablePast: 'Дата не может быть в прошлом',
  minDate: 'Начальная дата не может быть больше конечной',
  maxDate: 'Дата не может быть в будущем',
  shouldDisableDate: 'Дата не может быть в прошлом',
  shouldDisableMonth: 'Дата не может быть в прошлом',
  shouldDisableYear: 'Дата не может быть в прошлом',
} as const;
