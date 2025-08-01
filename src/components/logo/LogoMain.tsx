// material-ui
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface LogoMainProps {
  reverse?: boolean;
}

// ==============================|| LOGO SVG ||============================== //

export default function LogoMain({ reverse }: LogoMainProps) {
  const theme = useTheme();
  
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      {/* Trax Logo SVG */}
      <svg width="35" height="23.38" viewBox="0 0 500 334" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M158.316 16.8003C175.75 17.5503 193.283 18.1003 210.9 18.4003C269.984 87.1006 346.517 111.534 414.717 122.151C403.584 136.867 392.401 151.284 381.201 165.551C269.934 143.367 197.267 76.6505 158.316 16.8003Z" 
          fill={theme.palette.primary.main}
        />
        <path 
          d="M500 0C476.95 36.3502 453.633 69.7503 430.133 101.517C330.182 104.567 260.266 63.8003 217.015 18.5001C311.499 19.8334 407.866 14.4001 500 0Z" 
          fill={theme.palette.primary.main}
        />
        <path 
          d="M98.5173 13.3325C116.551 14.6492 134.751 15.7325 153.084 16.5825C202.634 108.95 278.118 158.35 356.268 197.083C348.268 207.15 340.252 217.167 332.252 227.233C218.601 179.95 144.018 101.9 98.5173 13.3325Z" 
          fill={theme.palette.primary.main}
        />
        <path 
          d="M0 3.7832C29.7001 7.39989 60.1669 10.4332 91.1837 12.7832C145.417 136.384 221.868 212.051 296.301 272.668C280.885 292.384 265.468 312.485 250.101 333.335C164.217 237.368 79.3337 147.167 0 3.7832Z" 
          fill={theme.palette.primary.main}
        />
      </svg>
      
      {/* Trax Text */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: reverse ? theme.palette.common.white : theme.palette.common.black,
          letterSpacing: '-0.5px'
        }}
      >
        Trax
      </Typography>
    </Box>
  );
}
