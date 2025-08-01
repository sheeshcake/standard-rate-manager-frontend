import MainCard from 'components/MainCard';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// ==============================|| RATE DEFINITION PAGE ||============================== //

export default function RateDefinition() {
  return (
    <MainCard title="Rate Definition">
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Rate Definition Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This page will contain the rate definition management functionality.
        </Typography>
      </Box>
    </MainCard>
  );
}
