import { Alert, Snackbar } from '@mui/material';
import { TMessageType } from 'types/common';

/** Выше Loader (1400) и MUI Dialog (1300) */
const SNACKBAR_Z_INDEX = 1500;

type TProps = {
  isOpen: boolean;
  type?: TMessageType;
  text: string;
  timeout?: number | null;
  onCloseAction: () => void;
};

const AlertSnackbar: React.FC<TProps> = ({
  isOpen,
  type = 'error',
  text,
  timeout = 2000,
  onCloseAction,
}) => {
  return (
    <Snackbar
      open={isOpen}
      color={type}
      onClose={onCloseAction}
      key={`showSnackbar-${text}`}
      autoHideDuration={timeout}
      sx={{ zIndex: SNACKBAR_Z_INDEX }}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        variant='filled'
        severity={type}
        onClose={onCloseAction}
        sx={{ width: '100%', color: 'common.white' }}
      >
        {text}
      </Alert>
    </Snackbar>
  );
};

export default AlertSnackbar;
