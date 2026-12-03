import { useEffect } from 'react';
import { PROJECT_NAME } from 'config';
import { EPageTitles } from 'types/app';
import { useAppDispatch, useAppSelector } from 'store';
import { getSecond } from 'store/effects/secondEffect';
import { Box, Paper, Typography } from '@mui/material';
import PageHeader from 'components/ui/PageHeader/PageHeader';
import styles from './Second.module.scss';

const Second = () => {
  const dispatch = useAppDispatch();
  const { loading, data } = useAppSelector(store => store.second);

  useEffect(() => {
    document.title = `${EPageTitles.SECOND} | ${PROJECT_NAME}`;
  }, []);

  useEffect(() => {
    // dispatch(getSecond());
  }, [dispatch]);

  return (
    <Box className={styles.Second} component='section'>
      <PageHeader
        title={EPageTitles.SECOND}
        // count={data.length}
      />

      <Paper className={styles.Second__paper}>
        <Typography variant='body1'>
          {loading ? 'Загрузка данных...' : 'Шаблон страницы Second'}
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

export default Second;
