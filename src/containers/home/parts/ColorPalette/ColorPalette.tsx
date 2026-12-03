import { Typography } from '@mui/material';
import {
  darkThemeColors,
  EStatusColors,
  lightThemeColors,
} from 'contexts/mui-theme/colors';
import styles from './ColorPalette.module.scss';

type TColorItem = {
  name: string;
  value: string;
};

type TScheme = {
  readonly [Key in keyof typeof lightThemeColors]: string;
};

const statusItems: TColorItem[] = [
  { name: 'Основной', value: EStatusColors.PRIMARY },
  { name: 'Дополнительный', value: EStatusColors.SECONDARY },
  { name: 'Успех', value: EStatusColors.SUCCESS },
  { name: 'Предупреждение', value: EStatusColors.WARNING },
  { name: 'Ошибка', value: EStatusColors.ERROR },
  { name: 'Информация', value: EStatusColors.INFO },
];

const getGroups = (scheme: TScheme) => [
  { title: 'Цвета', items: statusItems },
  {
    title: 'Текст',
    items: [
      { name: 'Основной', value: scheme.textPrimary },
      { name: 'Вторичный', value: scheme.textSecondary },
    ],
  },
  {
    title: 'Сайдбар',
    items: [
      { name: 'Фон', value: scheme.sidebarBg },
      { name: 'Текст и иконки', value: scheme.sidebarText },
      { name: 'Текст при наведении', value: scheme.sidebarTextHover },
    ],
  },
  {
    title: 'Страница',
    items: [
      { name: 'Фон', value: scheme.background },
      { name: 'Карточка', value: scheme.paper },
      { name: 'Разделитель', value: scheme.divider },
    ],
  },
];

const schemes: { title: string; scheme: TScheme }[] = [
  { title: 'Светлая тема', scheme: lightThemeColors },
  { title: 'Тёмная тема', scheme: darkThemeColors },
];

const Swatch: React.FC<TColorItem> = ({ name, value }) => (
  <div className={styles.Swatch}>
    <div className={styles.Swatch__sample} style={{ background: value }} />
    <Typography variant='body2' color='inherit'>
      {name}
    </Typography>
    <Typography
      variant='caption'
      color='inherit'
      className={styles.Swatch__value}
    >
      {value}
    </Typography>
  </div>
);

const ColorPalette = () => (
  <div className={styles.ColorPalette}>
    {schemes.map(({ title, scheme }) => (
      <section
        key={title}
        className={styles.ColorPalette__scheme}
        style={{
          background: scheme.background,
          color: scheme.textPrimary,
          borderColor: scheme.divider,
        }}
      >
        <Typography variant='h6' color='inherit'>
          {title}
        </Typography>

        {getGroups(scheme).map(group => (
          <div key={group.title} className={styles.ColorPalette__group}>
            <Typography variant='subtitle1' color='inherit'>
              {group.title}
            </Typography>
            <div className={styles.ColorPalette__grid}>
              {group.items.map(item => (
                <Swatch
                  key={`${title}-${group.title}-${item.name}`}
                  {...item}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    ))}
  </div>
);

export default ColorPalette;
