import { BrowserRouter } from 'react-router-dom';

type TProps = {
  children: React.ReactNode;
};

const RouterContext: React.FC<TProps> = ({ children }) => {
  return <BrowserRouter>{children}</BrowserRouter>;
};

export default RouterContext;
