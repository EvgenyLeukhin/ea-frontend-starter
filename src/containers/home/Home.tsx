import { useEffect } from 'react';
import { PROJECT_NAME } from 'config';
import { EPageTitles } from 'types/app';
import { useAppDispatch, useAppSelector } from 'store';
import { getHome } from 'store/effects/homeEffect';
import { Box, Paper, Typography } from '@mui/material';
import PageHeader from 'components/ui/PageHeader/PageHeader';
import ColorPalette from './parts/ColorPalette/ColorPalette';
import styles from './Home.module.scss';

const Home = () => {
  const dispatch = useAppDispatch();
  const { loading, data } = useAppSelector(store => store.home);

  useEffect(() => {
    document.title = `${EPageTitles.HOME} | ${PROJECT_NAME}`;
  }, []);

  useEffect(() => {
    // dispatch(getHome());
  }, [dispatch]);

  return (
    <Box className={styles.Home} component='section'>
      <PageHeader
        title={EPageTitles.HOME}
        // count={data.length}
      />

      <Paper className={styles.Home__paper}>
        <ColorPalette />

        {loading && (
          <Typography className={styles.Home__status} variant='body1'>
            Загрузка данных...
          </Typography>
        )}

        {data.map(item => (
          <Typography key={item.id} color='text.secondary'>
            {item.title}
          </Typography>
        ))}
      </Paper>
    </Box>
  );
};

export default Home;
