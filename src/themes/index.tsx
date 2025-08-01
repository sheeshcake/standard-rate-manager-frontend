import { useMemo } from 'react';

// material-ui
import { createTheme, StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// project imports
import Palette from './palette';
import Typography from './typography';
import CustomShadows from './shadows';
import componentsOverride from './overrides';

interface ThemeCustomizationProps {
  children: React.ReactNode;
}

// ==============================|| DEFAULT THEME - MAIN ||============================== //

export default function ThemeCustomization({ children }: ThemeCustomizationProps) {
  const theme = Palette('light', 'default');

  // Custom Trax color palette
  const customPrimary = {
    lighter: '#e8f5f3',
    100: '#c8e6e0',
    200: '#a4d6cc',
    light: '#80c6b8',
    400: '#6bb8a9',
    main: '#67b5ab', // Main Trax color
    dark: '#5ba499',
    700: '#4d9186',
    darker: '#3f7e74',
    900: '#316a62',
    contrastText: '#fff'
  };

  // Override the primary color in the theme
  const themeWithCustomPrimary = {
    ...theme,
    palette: {
      ...theme.palette,
      primary: customPrimary
    }
  };

  const themeTypography = Typography(`'Public Sans', sans-serif`);
  const themeCustomShadows = useMemo(() => CustomShadows(themeWithCustomPrimary), [themeWithCustomPrimary]);

  const themeOptions = useMemo(
    () => ({
      breakpoints: {
        values: {
          xs: 0,
          sm: 768,
          md: 1024,
          lg: 1266,
          xl: 1440
        }
      },
      direction: 'ltr' as const,
      mixins: {
        toolbar: {
          minHeight: 60,
          paddingTop: 8,
          paddingBottom: 8
        }
      },
      palette: themeWithCustomPrimary.palette,
      customShadows: themeCustomShadows,
      typography: themeTypography
    }),
    [themeWithCustomPrimary, themeTypography, themeCustomShadows]
  );

  const themes = createTheme(themeOptions as any);
  themes.components = componentsOverride(themes);

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={themes}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}
