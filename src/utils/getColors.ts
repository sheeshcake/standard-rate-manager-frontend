import { Theme } from '@mui/material/styles';

// ==============================|| CUSTOM FUNCTION - COLORS ||============================== //

export type ColorType = 'secondary' | 'error' | 'warning' | 'info' | 'success' | 'primary';

export default function getColors(theme: Theme, color?: ColorType) {
  switch (color) {
    case 'secondary':
      return theme.palette.secondary;
    case 'error':
      return theme.palette.error;
    case 'warning':
      return theme.palette.warning;
    case 'info':
      return theme.palette.info;
    case 'success':
      return theme.palette.success;
    default:
      return theme.palette.primary;
  }
}
