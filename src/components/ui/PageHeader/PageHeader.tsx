import { Box, Typography } from '@mui/material';
import ThemeModeToggle from './ThemeModeToggle';
import styles from './PageHeader.module.scss';

type TProps = {
  title?: string;
  count?: number;
  children?: React.ReactNode;
};

const PageHeader: React.FC<TProps> = ({ title, count, children }) => {
  const isCount = typeof count !== 'undefined';

  return (
    <Box className={styles.PageHeader} component='header'>
      {title && (
        <Typography component='h2'>
          <>
            <Typography component='b' color='primary'>
              {title}
            </Typography>
            {isCount && <span>{`(${count})`}</span>}
          </>
        </Typography>
      )}

      <Box className={styles.PageHeader__actions}>
        {children}
        <ThemeModeToggle />
      </Box>
    </Box>
  );
};

export default PageHeader;
