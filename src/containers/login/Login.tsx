import { useEffect } from 'react';
import { useAppSelector } from 'store';
import { PROJECT_NAME } from 'config';
import { Background, Logo, LoginForm } from './parts';
import { EPageTitles } from 'types/app';
import styles from './Login.module.scss';

export const Login = () => {
  useEffect(() => {
    document.title = `${EPageTitles.LOGIN} | ${PROJECT_NAME}`;
  }, []);

  const isLogined = useAppSelector(state => state.app.isLogined);

  return (
    <section className={styles.Login}>
      <Background isLogined={isLogined} />

      <section className={styles.Login__layout}>
        <Logo isLogined={isLogined} />
        <LoginForm isLogined={isLogined} />
      </section>
    </section>
  );
};
