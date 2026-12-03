export const convertKopToRubStr = (kopAmount: number | string): string => {
  const amount = Number(kopAmount);

  if (amount < 0) {
    return 'Некорректное значение';
  }

  const rubles = (amount / 100).toLocaleString('ru', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `${rubles} ₽`;
};
