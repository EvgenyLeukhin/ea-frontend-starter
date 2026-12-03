import { useEffect, useState } from 'react';
import { ERouteNames } from 'types/app';
import { TStore, useAppDispatch, useAppSelector } from 'store';
import { useSelector } from 'react-redux';
import {
  setLoading as setLoadingApp,
  setMessage as setMessageApp,
} from 'store/slices/appSlice';
import {
  setLoading as setLoadingHome,
  setMessage as setMessageHome,
} from 'store/slices/homeSlice';
import {
  setLoading as setLoadingSecond,
  setMessage as setMessageSecond,
} from 'store/slices/secondSlice';
import {
  setLoading as setLoadingThird,
  setMessage as setMessageThird,
} from 'store/slices/thirdSlice';
import Box from '@mui/material/Box';
import { CircularProgress } from '@mui/material';
import AlertSnackbar from 'components/ui/AlertSnackbar/AlertSnackbar';
import NavigationMenu from '../NavigationMenu/NavigationMenu';
import cn from 'classnames';
import styles from './MainLayout.module.scss';

export const SIDEBAR_WIDTH_SMALL = 70;
export const SIDEBAR_WIDTH_BIG = 320;

type TProps = {
  page: ERouteNames;
  children: React.ReactNode;
};

const MainLayout: React.FC<TProps> = ({ page, children }) => {
  const dispatch = useAppDispatch();
  const isSidebarToggled = useSelector(
    (state: TStore) => state.app.isSidebarToggled,
  );

  const appLoading = useAppSelector(store => store.app.loading);
  const homeLoading = useAppSelector(store => store.home.loading);
  const secondLoading = useAppSelector(store => store.second.loading);
  const thirdLoading = useAppSelector(store => store.third.loading);

  const isLoading = appLoading || homeLoading || secondLoading || thirdLoading;

  const resetLoading = () => {
    dispatch(setLoadingApp(false));

    switch (page) {
      case ERouteNames.HOME:
        dispatch(setLoadingHome(false));
        break;
      case ERouteNames.SECOND:
        dispatch(setLoadingSecond(false));
        break;
      case ERouteNames.THIRD:
        dispatch(setLoadingThird(false));
        break;
      default:
        break;
    }
  };

  const [clickCount, setClickCount] = useState<number>(0);

  useEffect(() => {
    if (clickCount === 10) {
      resetLoading();
      setClickCount(0);
    }
  }, [clickCount]);

  const appMessage = useAppSelector(store => store.app.message);
  const homeMessage = useAppSelector(store => store.home.message);
  const secondMessage = useAppSelector(store => store.second.message);
  const thirdMessage = useAppSelector(store => store.third.message);

  const message = appMessage || homeMessage || secondMessage || thirdMessage;
  const isMessage = !!message;

  const handleCloseMessageSnackbar = () => {
    dispatch(setMessageApp(null));
    dispatch(setMessageHome(null));
    dispatch(setMessageSecond(null));
    dispatch(setMessageThird(null));
  };

  return (
    <Box className={cn(styles.MainLayout, styles[`MainLayout__${page}`])}>
      <NavigationMenu isSidebarToggled={isSidebarToggled} />

      {isMessage && (
        <AlertSnackbar
          timeout={3000}
          type={message.type}
          isOpen={isMessage}
          text={message.text}
          onCloseAction={handleCloseMessageSnackbar}
        />
      )}

      <Box component='main' sx={{ pl: 0 }}>
        {isLoading && (
          <div className={styles.MainLayout__loader}>
            <CircularProgress onClick={() => setClickCount(clickCount + 1)} />
          </div>
        )}

        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
