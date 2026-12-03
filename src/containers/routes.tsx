import { JSX } from 'react';
import { Navigate, Route, Routes as ReactRoutes } from 'react-router-dom';
import { EPageTitles, ERouteNames } from 'types/app';
import { useAppSelector } from 'store';
import { Home, Login, NotFound, Second, Third } from 'containers';
import MainLayout from 'components/ui/MainLayout/MainLayout';
import HomeIcon from 'assets/icons/menu/home.svg';
import ListIcon from 'assets/icons/menu/list.svg';
import SettingsIcon from 'assets/icons/menu/settings.svg';

export type TRoute = {
  path: string;
  element: JSX.Element;
  className: ERouteNames;
  title: EPageTitles;
  icon?: React.ReactNode;
  isSidebar?: boolean;
};

export const routes: TRoute[] = [
  {
    path: `/${ERouteNames.LOGIN}`,
    element: <Login />,
    className: ERouteNames.LOGIN,
    title: EPageTitles.LOGIN,
    isSidebar: false,
  },
  {
    path: '/',
    element: <Home />,
    title: EPageTitles.HOME,
    className: ERouteNames.HOME,
    icon: HomeIcon,
    isSidebar: true,
  },
  {
    path: `/${ERouteNames.SECOND}`,
    element: <Second />,
    title: EPageTitles.SECOND,
    className: ERouteNames.SECOND,
    icon: ListIcon,
    isSidebar: true,
  },
  {
    path: `/${ERouteNames.THIRD}`,
    element: <Third />,
    title: EPageTitles.THIRD,
    className: ERouteNames.THIRD,
    icon: SettingsIcon,
    isSidebar: true,
  },
  {
    path: '*',
    element: <NotFound />,
    title: EPageTitles.NOT_FOUND,
    className: ERouteNames.NOT_FOUND,
    isSidebar: false,
  },
];

// const Routes = () => {
//   const authData = useAppSelector(store => store.app.authData);

//   return (
//     <ReactRoutes>
//       {routes.map(route => {
//         const returnElement = () => {
//           if (route.path === '/login') {
//             return authData ? <Navigate to='/' replace /> : <Login />;
//           }

//           return authData ? (
//             <MainLayout page={route.className}>{route.element}</MainLayout>
//           ) : (
//             <Navigate to='/login' replace />
//           );
//         };

//         return (
//           <Route
//             key={route.title}
//             path={route.path}
//             element={returnElement()}
//           />
//         );
//       })}

//       <Route path='*' element={<NotFound />} />
//     </ReactRoutes>
//   );
// };

// TODO: потом вернуть код, который был до этого
const Routes = () => {
  return (
    <ReactRoutes>
      {routes.map(route => {
        if (route.path === '/login') {
          return (
            <Route
              key={route.title}
              path={route.path}
              element={route.element}
            />
          );
        }

        return (
          <Route
            key={route.title}
            path={route.path}
            element={
              <MainLayout page={route.className}>{route.element}</MainLayout>
            }
          />
        );
      })}
    </ReactRoutes>
  );
};

export default Routes;
