import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PROJECT_NAME } from 'config';
import { routes } from 'containers/routes';
import { useAppDispatch, useAppSelector } from 'store';
import { logout, toggleSidebar } from 'store/slices/appSlice';
import defaultAvatar from 'assets/img/default_avatar.png';
import LogoutIcon from 'assets/icons/menu/logout.svg';
import { Avatar, Box, Tooltip } from '@mui/material';
import {
  SIDEBAR_WIDTH_BIG,
  SIDEBAR_WIDTH_SMALL,
} from '../MainLayout/MainLayout';
import ConfirmationModal from '../ConfirmationModal/ConfirmationModal';
import cn from 'classnames';
import styles from './NavigationMenu.module.scss';

type TProps = {
  isSidebarToggled: boolean;
};

export const toCssUrl = (value: unknown) =>
  typeof value === 'string' ? `url(${JSON.stringify(value)})` : undefined;

const NavigationMenu: React.FC<TProps> = ({ isSidebarToggled }) => {
  const url = useLocation().pathname;
  const dispatch = useAppDispatch();
  const authData = useAppSelector(store => store.app.authData);
  const [openLogoutModal, setOpenLogoutModal] = useState(false);

  const handleOpenLogoutModal = () => {
    setOpenLogoutModal(true);
  };

  const handleCloseLogoutModal = () => {
    setOpenLogoutModal(false);
  };

  const handleLogoutConfirm = () => {
    dispatch(logout());
    handleCloseLogoutModal();
  };

  return (
    <Box
      component='aside'
      className={cn(styles.NavigationMenu, {
        [styles.isToggled]: isSidebarToggled,
      })}
      sx={{
        width: isSidebarToggled
          ? `${SIDEBAR_WIDTH_BIG}px`
          : `${SIDEBAR_WIDTH_SMALL}px`,
        '--sidebar-width-small': `${SIDEBAR_WIDTH_SMALL}px`,
        '--sidebar-width-big': `${SIDEBAR_WIDTH_BIG}px`,
      }}
    >
      <Box
        className={styles.NavigationMenu__wrapper}
        sx={{
          width: isSidebarToggled
            ? `${SIDEBAR_WIDTH_BIG - 1}px`
            : `${SIDEBAR_WIDTH_SMALL - 1}px`,
        }}
      >
        <Box className={styles.NavigationMenu__top}>
          <Box
            className={cn(styles.NavigationMenu__toggler, {
              [styles.isToggled]: isSidebarToggled,
            })}
            onClick={() => dispatch(toggleSidebar())}
          >
            <Box className={styles.NavigationMenu__profile}>
              <Avatar
                alt={PROJECT_NAME}
                src={defaultAvatar}
                className={styles.NavigationMenu__avatar}
              />

              <Box component='span' className={styles.profileName}>
                <b>{PROJECT_NAME.toUpperCase()}</b>
              </Box>
            </Box>
            <i />
          </Box>

          <Box component='nav' className={styles.NavigationMenu__links}>
            {routes.map(
              route =>
                route.isSidebar && (
                  <Tooltip
                    disableInteractive
                    key={route.title}
                    title={!isSidebarToggled ? route.title : ''}
                    slotProps={{
                      tooltip: {
                        style: { whiteSpace: 'nowrap' },
                      },
                    }}
                  >
                    <NavLink
                      key={route.path}
                      to={route.path}
                      className={cn(styles.NavigationMenu__link, {
                        [styles.isActive]: url === route.path,
                      })}
                    >
                      <i
                        className={styles.maskIcon}
                        style={{
                          WebkitMaskImage: toCssUrl(route.icon),
                          maskImage: toCssUrl(route.icon),
                        }}
                      />
                      <span>{route.title}</span>
                    </NavLink>
                  </Tooltip>
                ),
            )}
          </Box>
        </Box>

        <Box className={styles.NavigationMenu__bottom}>
          <Tooltip
            key='logout'
            disableInteractive
            title={!isSidebarToggled ? 'Выйти' : ''}
          >
            <NavLink
              to='#'
              key='logout'
              className={styles.NavigationMenu__link}
              onClick={event => {
                event.preventDefault();
                handleOpenLogoutModal();
              }}
            >
              <i
                className={styles.maskIcon}
                style={{
                  WebkitMaskImage: toCssUrl(LogoutIcon),
                  maskImage: toCssUrl(LogoutIcon),
                }}
              />
              <span>{`Выйти ${authData?.login ? `(${authData?.login?.toUpperCase()})` : ''}`}</span>
            </NavLink>
          </Tooltip>
        </Box>
      </Box>

      <ConfirmationModal
        title='Выйти'
        isOpen={openLogoutModal}
        handleConfirmModal={handleLogoutConfirm}
        handleCloseModal={handleCloseLogoutModal}
        description={`${authData?.login?.toUpperCase()}, вы уверены, что хотите выйти из системы?`}
      />
    </Box>
  );
};

export default NavigationMenu;
