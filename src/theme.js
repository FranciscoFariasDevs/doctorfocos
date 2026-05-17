import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#0d2137',
      light: '#1a3a5c',
      dark: '#071524',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#FFB300',
      light: '#FFD54F',
      dark: '#FF8F00',
      contrastText: '#0d2137',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#0d2137',
      secondary: '#4a6080',
    },
  },
  typography: {
    fontFamily: '"Montserrat", "Roboto", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-1px' },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          fontSize: '1rem',
          padding: '12px 32px',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 6px 24px rgba(0,0,0,0.15)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 4px 24px rgba(13,33,55,0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 12 } },
      },
    },
  },
})

export default theme
