// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import { SxProps, Theme } from '@mui/material/styles';

// project imports
import getColors from 'utils/getColors';
import { ColorType } from 'utils/getColors';

interface DotProps {
  color?: ColorType;
  size?: number;
  variant?: 'outlined' | 'filled';
  sx?: SxProps<Theme>;
}

export default function Dot({ color, size, variant, sx }: DotProps) {
  const theme = useTheme();
  const colors = getColors(theme, color || 'primary');
  const { main } = colors;

  return (
    <Box
      sx={{
        width: size || 8,
        height: size || 8,
        borderRadius: '50%',
        ...(variant === 'outlined' ? { border: `1px solid ${main}` } : { bgcolor: main }),
        ...sx
      }}
    />
  );
}
