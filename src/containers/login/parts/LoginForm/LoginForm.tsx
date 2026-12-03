import React, { type ComponentPropsWithoutRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'store';

// components
import {
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { setMessage } from 'store/slices/appSlice';
import { login } from 'store/effects/appEffect';
import UserIcon from 'components/icons/UserIcon';
import AlertSnackbar from 'components/ui/AlertSnackbar/AlertSnackbar';

// styles
import cn from 'classnames';
import styles from './LoginForm.module.scss';

type TProps = {
  isLogined: boolean;
};

const LoginForm: React.FC<TProps> = ({ isLogined }) => {
  const dispatch = useAppDispatch();
  const theme = useTheme();

  // local state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // selectors
  const loading = useAppSelector(store => store.app.loading);
  const message = useAppSelector(store => store.app.message);

  // alerts
  const isError = message?.type === 'error';
  const isSuccess = message?.type === 'success';
  const removeMessage = () => dispatch(setMessage(null));

  // показ пароля
  const handleTogglePasswordVisibility = () => {
    setShowPassword(prevShowPassword => !prevShowPassword);
  };

  // отправка формы
  const handleSubmit: ComponentPropsWithoutRef<'form'>['onSubmit'] = event => {
    event.preventDefault();
    dispatch(login(email, password));
  };

  return (
    <>
      {/* succes alert */}
      <AlertSnackbar
        type='success'
        timeout={1000}
        isOpen={isSuccess}
        text='Успешная авторизация'
        onCloseAction={removeMessage}
      />

      {/* error alert */}
      <AlertSnackbar
        type='error'
        isOpen={isError}
        timeout={null}
        onCloseAction={removeMessage}
        text={message?.text || 'Ошибка авторизации'}
      />

      <Container component='main' maxWidth='xs' className={styles.LoginForm}>
        <Paper
          className={cn(styles.LoginForm__container, 'animate__animated', {
            [styles.shake]: isError,
            'animate__delay-1s': isLogined,
            animate__backOutRight: isLogined,
          })}
        >
          <Typography component='h2'>Вход в&nbsp;приложение</Typography>

          {loading && (
            <Box
              className={styles.loading}
              sx={{ display: 'flex', justifyContent: 'center' }}
            >
              <CircularProgress size={50} />
            </Box>
          )}

          <Box className={styles.LoginForm__image}>
            <UserIcon
              color={
                isError ? theme.palette.error.main : theme.palette.warning.main
              }
            />
          </Box>

          <Box sx={{ mt: 1 }} component='form' onSubmit={handleSubmit}>
            {/* Email */}
            <TextField
              id='email'
              size='medium'
              required
              fullWidth
              autoFocus
              label='Email'
              name='email'
              value={email}
              margin='normal'
              autoComplete='email'
              onChange={event => setEmail(event.target.value)}
            />

            {/* Пароль */}
            <TextField
              id='password'
              size='medium'
              required
              fullWidth
              className={styles.LoginForm__field}
              margin='normal'
              name='password'
              label='Пароль'
              type={showPassword ? 'text' : 'password'}
              autoComplete='current-password'
              value={password}
              onChange={event => setPassword(event.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        edge='end'
                        aria-label='Показать или скрыть пароль'
                        onClick={handleTogglePasswordVisibility}
                      >
                        <span className='material-icons'>
                          {showPassword ? 'visibility_off' : 'visibility'}
                        </span>
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            {/* Войти */}
            <Button
              fullWidth
              type='submit'
              variant='contained'
              sx={{ mt: 3, mb: 2 }}
              disabled={!email || !password}
            >
              Войти
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default LoginForm;
