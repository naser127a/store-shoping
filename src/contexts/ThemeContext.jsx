//ThemeContext.jsx
import { createTheme } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { createContext, useEffect, useMemo, useState, useContext } from 'react';

const ThemeContext = createContext();

export default function ThemeContextProvider({ children }) {
  const [mode, setMode] = useState(localStorage.getItem('mode') || 'light');

  useEffect(() => {
    document.body.style.backgroundColor = mode === 'light' ? '#fff' : '#121212';
    document.body.style.color = mode === 'light' ? '#000' : '#fff';
  }, [mode]);

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
        ...(mode === 'light'
          ? {
              background: { default: '#fff', paper: '#f5f5f5' },
              text: { primary: '#000', secondary: '#555' },
            }
          : {
              background: { default: '#121212', paper: '#1e1e1e' },
              text: { primary: '#fff', secondary: '#aaa' },
            }),
      },
    });
  }, [mode]);

  useEffect(() => {
    localStorage.setItem('mode', mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };
  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  return useContext(ThemeContext);
};
