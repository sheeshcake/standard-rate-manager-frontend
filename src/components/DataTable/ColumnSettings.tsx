import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  FormControlLabel,
  Checkbox,
  Box,
  IconButton,
  List,
  ListItem,
  Divider,
} from '@mui/material';
import { CloseOutlined } from '@ant-design/icons';
import { ColumnSettingsProps } from './types';

const ColumnSettings: React.FC<ColumnSettingsProps> = ({
  open,
  onClose,
  columns,
  columnVisibility,
  onColumnVisibilityChange,
}) => {
  const handleToggleColumn = (columnId: string) => {
    const newVisibility = {
      ...columnVisibility,
      [columnId]: !columnVisibility[columnId],
    };
    onColumnVisibilityChange(newVisibility);
  };

  const handleShowAll = () => {
    const newVisibility: Record<string, boolean> = {};
    columns.forEach((column: any) => {
      const id = column.id || column.accessorKey;
      if (id) {
        newVisibility[id] = true;
      }
    });
    onColumnVisibilityChange(newVisibility);
  };

  const handleHideAll = () => {
    const newVisibility: Record<string, boolean> = {};
    columns.forEach((column: any) => {
      const id = column.id || column.accessorKey;
      if (id) {
        newVisibility[id] = false;
      }
    });
    onColumnVisibilityChange(newVisibility);
  };

  const handleResetToDefault = () => {
    const newVisibility: Record<string, boolean> = {};
    columns.forEach((column: any) => {
      const id = column.id || column.accessorKey;
      if (id) {
        // Default to visible unless explicitly set to hidden in column meta
        newVisibility[id] = column.meta?.defaultHidden !== true;
      }
    });
    onColumnVisibilityChange(newVisibility);
  };

  const getVisibleColumnCount = () => {
    return Object.values(columnVisibility).filter(Boolean).length;
  };

  const getTotalColumnCount = () => {
    return columns.length;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Column Settings</Typography>
          <IconButton onClick={onClose} size="small">
            <CloseOutlined />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box mb={2}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Showing {getVisibleColumnCount()} of {getTotalColumnCount()} columns
          </Typography>
          
          <Box display="flex" gap={1} mb={2}>
            <Button 
              size="small" 
              variant="outlined" 
              onClick={handleShowAll}
            >
              Show All
            </Button>
            <Button 
              size="small" 
              variant="outlined" 
              onClick={handleHideAll}
            >
              Hide All
            </Button>
            <Button 
              size="small" 
              variant="outlined" 
              onClick={handleResetToDefault}
            >
              Reset
            </Button>
          </Box>
        </Box>

        <Divider />

        <List dense>
          {columns.map((column: any) => {
            const id = column.id || column.accessorKey;
            const header = column.header || column.meta?.title || id;
            
            if (!id) return null;

            const isVisible = columnVisibility[id] !== false;
            
            return (
              <ListItem key={id} dense>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={isVisible}
                      onChange={() => handleToggleColumn(id)}
                      size="small"
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="body2">{header}</Typography>
                      {column.meta?.description && (
                        <Typography variant="caption" color="text.secondary">
                          {column.meta.description}
                        </Typography>
                      )}
                    </Box>
                  }
                  sx={{ width: '100%' }}
                />
              </ListItem>
            );
          })}
        </List>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={onClose} variant="contained">
          Apply
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnSettings;
