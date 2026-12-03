import { useEffect } from 'react';
import { PROJECT_NAME } from 'config';
import { EPageTitles } from 'types/app';
import { useAppDispatch, useAppSelector } from 'store';
import { getThird } from 'store/effects/thirdEffect';
import { Box, Paper, Typography } from '@mui/material';
import PageHeader from 'components/ui/PageHeader/PageHeader';
import styles from './third.module.scss';

const Third = () => {
  const dispatch = useAppDispatch();
  const { loading, data } = useAppSelector(store => store.third);

  useEffect(() => {
    document.title = `${EPageTitles.THIRD} | ${PROJECT_NAME}`;
  }, []);

  useEffect(() => {
    // dispatch(getThird());
  }, [dispatch]);

  return (
    <Box className={styles.third} component='section'>
      <PageHeader
        title={EPageTitles.THIRD}
        // count={data.length}
      />

      <Paper className={styles.third__paper}>
        <Typography variant='body1'>
          {loading ? 'Загрузка данных...' : 'Шаблон страницы Third'}
        </Typography>

        {data.map(item => (
          <Typography key={item.id} color='text.secondary'>
            {item.title}
          </Typography>
        ))}
      </Paper>
    </Box>
  );
};

export default Third;
