import MuiThemeContext from './mui-theme/MuiThemeContext';
import ReduxContext from './redux/reduxContext';
import RouterContext from './router/routerContext';

type TProps = {
  children: React.ReactNode;
};

const AppContext: React.FC<TProps> = ({ children }) => (
  <ReduxContext>
    <MuiThemeContext>
      <RouterContext>{children}</RouterContext>
    </MuiThemeContext>
  </ReduxContext>
);

export default AppContext;
