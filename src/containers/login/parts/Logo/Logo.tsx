import { useAppSelector } from 'store';
import { PROJECT_NAME } from 'config';

// assets
import LogoImage from 'assets/img/logo.png';

// contexts
import { ThemeMode } from 'contexts/mui-theme/themeMode';

// mui
import { Box } from '@mui/material';

// styles
import cn from 'classnames';
import styles from './Logo.module.scss';

type TProps = {
  isLogined: boolean;
};

const Logo: React.FC<TProps> = ({ isLogined }) => {
  const theme = useAppSelector(store => store.app.themeMode);
  const isDark = theme === ThemeMode.DARK;

  return (
    <div
      className={cn(styles.Logo, 'animate__animated', 'animate__delay-1s', {
        animate__backOutLeft: isLogined,
      })}
    >
      <img src={LogoImage} alt='Логотип' />

      <h2 className={styles.Logo__title} style={{ fontSize: '48px' }}>
        <span>{PROJECT_NAME}</span>
      </h2>
    </div>
  );
};

export default Logo;
