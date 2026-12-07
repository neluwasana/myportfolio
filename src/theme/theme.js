import { createTheme } from '@mui/material/styles';

export const getAppTheme = (mode) => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#3b82f6' : '#2563eb', // Royal Blue 500 / 600
        light: '#60a5fa', // Blue 400
        dark: '#1d4ed8',  // Blue 700
        contrastText: '#ffffff',
      },
      secondary: {
        main: '#6366f1',  // Indigo 500
        light: '#818cf8', // Indigo 400
        dark: '#4f46e5',  // Indigo 600
        contrastText: '#ffffff',
      },
      background: {
        default: isDark ? '#090d16' : '#f8fafc', // Deep Obsidian / Crisp Alabaster
        paper: isDark ? '#111827' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f8fafc' : '#0f172a',
        secondary: isDark ? '#94a3b8' : '#475569',
      },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    },
    typography: {
      fontFamily: '"Poppins", sans-serif',
      h1: {
        fontFamily: '"Poppins", sans-serif',
        fontWeight: 700,
      },
      h2: {
        fontFamily: '"Poppins", sans-serif',
        fontWeight: 600,
      },
      h3: {
        fontFamily: '"Poppins", sans-serif',
        fontWeight: 600,
      },
      h4: {
        fontFamily: '"Poppins", sans-serif',
        fontWeight: 700,
      },
      h5: {
        fontWeight: 600,
      },
      button: {
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.5px',
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            padding: '10px 24px',
            borderRadius: '10px',
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
            color: '#ffffff',
            fontWeight: 600,
            boxShadow: '0 4px 18px 0 rgba(59, 130, 246, 0.38)',
            '&:hover': {
              background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
              boxShadow: '0 6px 24px rgba(59, 130, 246, 0.52)',
            },
          },
          outlinedPrimary: {
            borderColor: 'rgba(59, 130, 246, 0.45)',
            color: isDark ? '#60a5fa' : '#2563eb',
            '&:hover': {
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.08)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? 'rgba(17, 24, 39, 0.76)' : 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(14px)',
            border: isDark ? '1px solid rgba(59, 130, 246, 0.16)' : '1px solid rgba(37, 99, 235, 0.16)',
            boxShadow: isDark
              ? '0 10px 30px -10px rgba(0, 0, 0, 0.45)'
              : '0 10px 30px -10px rgba(15, 23, 42, 0.07)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
    },
  });
};
