import cn from 'classnames';
import styles from './Background.module.scss';

type TProps = {
  isLogined: boolean;
};

const Background: React.FC<TProps> = ({ isLogined }) => (
  <div
    className={cn(styles.Background, {
      [styles.fadeOut]: isLogined,
    })}
  />
);

export default Background;
