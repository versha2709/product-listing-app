import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    primary: { main: '#131921' },
    secondary: { main: '#f08804' },
    background: { default: '#f4f5f7' },
  },
  shape: { borderRadius: 10 },
  typography: { button: { textTransform: 'none' } },
});
