import { useState, useMemo } from 'react';
import { Box, Chip, Typography, Button, TextField, InputAdornment } from '@mui/material';
import { PlusOutlined, ReloadOutlined, SettingOutlined, CloudDownloadOutlined, BarChartOutlined, ExperimentOutlined, SearchOutlined } from '@ant-design/icons';

// Components
import MainCard from 'components/MainCard';
import DataTable from 'components/DataTable/DataTable';

// API
import { StandardRateData, fetchStandardRates } from 'api/standardRates';

// ==============================|| STANDARD RATE PAGE ||============================== //

export default function StandardRate() {
  const [globalFilter, setGlobalFilter] = useState('');

  // Define columns for the DataTable
  const columns = useMemo(() => [
    {
      accessorKey: 'id',
      header: 'ID',
      size: 120,
      enableColumnFilter: true,
      cell: ({ getValue }: any) => (
        <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'text.secondary' }}>
          {getValue()}
        </Typography>
      )
    },
    {
      accessorKey: 'dateUpdated',
      header: 'Date Updated',
      size: 140,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => (
        <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
          {getValue()}
        </Typography>
      )
    },
    {
      accessorKey: 'rateSetName',
      header: 'Rate Set Name',
      size: 300,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => (
        <Typography 
          variant="body2" 
          sx={{ 
            maxWidth: 280, 
            overflow: 'hidden', 
            textOverflow: 'ellipsis',
            fontWeight: 500,
            color: 'primary.main',
            cursor: 'pointer',
            '&:hover': {
              textDecoration: 'underline'
            }
          }}
        >
          {getValue()}
        </Typography>
      )
    },
    {
      accessorKey: 'mode',
      header: 'Mode',
      size: 130,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => {
        const mode = getValue();
        const getColor = () => {
          switch (mode) {
            case 'Surface': return 'primary';
            case 'Parcel': return 'secondary';
            case 'Air': return 'info';
            case 'Freight Forwarder': return 'warning';
            case 'SPOT QUOTE': return 'error';
            case 'Surface FTL': return 'success';
            case 'Surface LTL': return 'default';
            default: return 'default';
          }
        };
        return (
          <Chip 
            label={mode} 
            color={getColor() as any}
            size="small"
            variant="outlined"
            sx={{ fontSize: '0.75rem', fontWeight: 500 }}
          />
        );
      }
    },
    {
      accessorKey: 'client',
      header: 'Client',
      size: 180,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => (
        <Typography variant="body2" sx={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {getValue()}
        </Typography>
      )
    },
    {
      accessorKey: 'carrier',
      header: 'Carrier',
      size: 180,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => (
        <Typography variant="body2" sx={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {getValue()}
        </Typography>
      )
    },
    {
      accessorKey: 'region',
      header: 'Region',
      size: 100,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => {
        const region = getValue();
        return region ? (
          <Chip 
            label={region} 
            size="small"
            color="default"
            variant="filled"
            sx={{ fontSize: '0.75rem', backgroundColor: 'grey.200' }}
          />
        ) : null;
      }
    },
    {
      accessorKey: 'group',
      header: 'Group',
      size: 100,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => {
        const group = getValue();
        return group ? (
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {group}
          </Typography>
        ) : null;
      }
    },
    {
      accessorKey: 'clientContact',
      header: 'Client Contact',
      size: 150,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => {
        const contact = getValue();
        return contact ? (
          <Typography 
            variant="body2" 
            color="primary.main" 
            sx={{ 
              cursor: 'pointer',
              fontSize: '0.875rem',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
          >
            {contact}
          </Typography>
        ) : null;
      }
    },
    {
      accessorKey: 'carrierContact',
      header: 'Carrier Contact',
      size: 150,
      enableColumnFilter: true,
      enableSorting: true,
      cell: ({ getValue }: any) => {
        const contact = getValue();
        return contact ? (
          <Typography 
            variant="body2" 
            color="primary.main" 
            sx={{ 
              cursor: 'pointer',
              fontSize: '0.875rem',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
          >
            {contact}
          </Typography>
        ) : null;
      }
    }
  ], []);

  return (
    <MainCard 
      title={
        <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>Standard Rates</Typography>
            <Box display="flex" gap={1}>
              <Chip
                icon={<BarChartOutlined />}
                label="Rates"
                color="primary"
                variant="filled"
                size="small"
                sx={{ fontWeight: 500 }}
              />
              <Chip
                label="2955"
                color="primary"
                variant="outlined"
                size="small"
                sx={{ fontWeight: 600 }}
              />
              <Chip
                icon={<ExperimentOutlined />}
                label="Pending Approval"
                color="secondary"
                variant="filled"
                size="small"
                sx={{ fontWeight: 500 }}
              />
              <Chip
                label="314"
                color="secondary"
                variant="outlined"
                size="small"
                sx={{ fontWeight: 600 }}
              />
              <Chip
                icon={<ReloadOutlined />}
                label="Expired & Expiring"
                color="warning"
                variant="filled"
                size="small"
                sx={{ fontWeight: 500 }}
              />
              <Chip
                label="1158"
                color="warning"
                variant="outlined"
                size="small"
                sx={{ fontWeight: 600 }}
              />
            </Box>
          </Box>
          
          <Box display="flex" alignItems="center" gap={2}>
            
            <Box display="flex" gap={1}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<BarChartOutlined />}
                sx={{ fontWeight: 500 }}
              >
                USAGE METRICS
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<CloudDownloadOutlined />}
                sx={{ fontWeight: 500 }}
              >
                DOWNLOADS
              </Button>
              <Button
                variant="contained"
                size="small"
                startIcon={<PlusOutlined />}
                sx={{ fontWeight: 500 }}
              >
                NEW RATESET
              </Button>
              <Button
                variant="contained"
                size="small"
                startIcon={<SettingOutlined />}
                color="secondary"
                sx={{ fontWeight: 500 }}
              >
                DEFINITION WIZARD
              </Button>
            </Box>
          </Box>
        </Box>
      }
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        '& .MuiCardContent-root': {
          padding: '0 !important',
        }
      }}
    >
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, p: 0 }}>
        <DataTable
          columns={columns}
          dataFetcher={fetchStandardRates}
          config={{
            height: 600,
            enableFiltering: true,
            enableSorting: true,
            enableColumnResizing: false,
            enableGlobalFilter: true,
            pageSize: 50
          }}
          globalFilter={globalFilter}
          onGlobalFilterChange={setGlobalFilter}
        />
      </Box>
    </MainCard>
  );
}
