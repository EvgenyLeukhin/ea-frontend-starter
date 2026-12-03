import ReactDOM from 'react-dom/client';

// index components
import AppContext from 'contexts';
import AppRoutes from 'containers/routes';

// styles
import './styles/global.scss';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <AppContext>
    <AppRoutes />
  </AppContext>,
);
