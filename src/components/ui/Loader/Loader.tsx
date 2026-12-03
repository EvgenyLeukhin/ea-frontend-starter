// Этому компоненту нужен position: relative родителя и height: 100%;

import { CircularProgress } from '@mui/material';
import styles from './Loader.module.scss';

type TProps = {
  isLoading: boolean;
};

const Loader: React.FC<TProps> = ({ isLoading }) => {
  if (isLoading) {
    return (
      <div className={styles.Loader}>
        <CircularProgress />
      </div>
    );
  }
  return <></>;
};

export default Loader;
