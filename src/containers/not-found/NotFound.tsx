import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Paper, Typography } from '@mui/material';
import { EPageTitles } from 'types/app';

const NotFound: React.FC = () => (
  <Box
    component='main'
    sx={{
      display: 'flex',
      minHeight: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      px: 2,
    }}
  >
    <Paper
      elevation={0}
      sx={{
        maxWidth: 520,
        width: '100%',
        p: 4,
        textAlign: 'center',
        borderRadius: 4,
      }}
    >
      <Typography variant='h1' color='primary' sx={{ fontWeight: 700 }}>
        404
      </Typography>

      <Typography variant='h5' sx={{ mt: 2 }}>
        {EPageTitles.NOT_FOUND}
      </Typography>

      <Typography color='text.secondary' sx={{ mt: 1, mb: 4 }}>
        Возможно, страница была удалена или указан неверный адрес.
      </Typography>

      <Button component={RouterLink} to='/' variant='contained'>
        На главную
      </Button>
    </Paper>
  </Box>
);

export default NotFound;
