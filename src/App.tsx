import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppProvider } from './context/AppContext';
import { SnackbarProvider } from './context/SnackbarContext';
import { Layout } from './components/Layout/Layout';
import { Calendar } from './pages/Calendar/Calendar';
import { Clients } from './pages/Clients/Clients';
import { Analytics } from './pages/Analytics/Analytics';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppProvider>
        <SnackbarProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<Calendar />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </SnackbarProvider>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
