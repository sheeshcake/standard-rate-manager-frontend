import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Chip,
  Stack,
} from '@mui/material';
import { CloseOutlined } from '@ant-design/icons';
import { FilterDialogProps, ColumnFilter, FilterOperator } from './types';
import { useColumnFilterOperators, getColumnDataType } from './utils';

const FilterDialog: React.FC<FilterDialogProps> = ({
  open,
  onClose,
  column,
  onFilterChange,
  currentFilter,
}) => {
  const [operator, setOperator] = useState<FilterOperator>('contains');
  const [value, setValue] = useState<any>('');
  const [betweenValues, setBetweenValues] = useState<[string, string]>(['', '']);
  const [arrayValues, setArrayValues] = useState<string[]>([]);
  const [newArrayValue, setNewArrayValue] = useState('');

  // Don't render if column is null
  if (!column) {
    return null;
  }

  const columnType = getColumnDataType(column);
  const availableOperators = useColumnFilterOperators(columnType);

  useEffect(() => {
    if (currentFilter) {
      setOperator(currentFilter.operator || 'contains');
      if (currentFilter.operator === 'between') {
        const values = Array.isArray(currentFilter.value) ? currentFilter.value : ['', ''];
        setBetweenValues([String(values[0] || ''), String(values[1] || '')]);
      } else if (currentFilter.operator === 'isAnyOf') {
        setArrayValues(Array.isArray(currentFilter.value) ? currentFilter.value.map(String) : []);
      } else {
        setValue(currentFilter.value || '');
      }
    } else {
      resetForm();
    }
  }, [currentFilter, open]);

  const resetForm = () => {
    setOperator('contains');
    setValue('');
    setBetweenValues(['', '']);
    setArrayValues([]);
    setNewArrayValue('');
  };

  const handleApplyFilter = () => {
    let filterValue: any;

    if (operator === 'isEmpty' || operator === 'isNotEmpty') {
      filterValue = null;
    } else if (operator === 'between') {
      filterValue = betweenValues;
    } else if (operator === 'isAnyOf') {
      filterValue = arrayValues;
    } else {
      filterValue = value;
    }

    const filter: ColumnFilter = {
      id: column.id,
      value: filterValue,
      operator,
    };

    onFilterChange(filter);
    onClose();
  };

  const handleClearFilter = () => {
    onFilterChange(null);
    onClose();
  };

  const addArrayValue = () => {
    if (newArrayValue.trim() && !arrayValues.includes(newArrayValue.trim())) {
      setArrayValues([...arrayValues, newArrayValue.trim()]);
      setNewArrayValue('');
    }
  };

  const removeArrayValue = (valueToRemove: string) => {
    setArrayValues(arrayValues.filter(v => v !== valueToRemove));
  };

  const renderValueInput = () => {
    if (operator === 'isEmpty' || operator === 'isNotEmpty') {
      return (
        <Typography variant="body2" color="text.secondary">
          No value required for this operator
        </Typography>
      );
    }

    if (operator === 'between') {
      return (
        <Box display="flex" gap={2} alignItems="center">
          <TextField
            label="Min"
            value={betweenValues[0]}
            onChange={(e) => setBetweenValues([e.target.value, betweenValues[1]])}
            type={columnType === 'number' ? 'number' : 'text'}
            size="small"
            fullWidth
          />
          <Typography>and</Typography>
          <TextField
            label="Max"
            value={betweenValues[1]}
            onChange={(e) => setBetweenValues([betweenValues[0], e.target.value])}
            type={columnType === 'number' ? 'number' : 'text'}
            size="small"
            fullWidth
          />
        </Box>
      );
    }

    if (operator === 'isAnyOf') {
      return (
        <Box>
          <Box display="flex" gap={1} mb={2}>
            <TextField
              label="Add value"
              value={newArrayValue}
              onChange={(e) => setNewArrayValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addArrayValue()}
              size="small"
              fullWidth
            />
            <Button onClick={addArrayValue} variant="outlined" size="small">
              Add
            </Button>
          </Box>
          {arrayValues.length > 0 && (
            <Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Selected values:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {arrayValues.map((val, index) => (
                  <Chip
                    key={index}
                    label={val}
                    onDelete={() => removeArrayValue(val)}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      );
    }

    return (
      <TextField
        label="Filter value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type={columnType === 'number' ? 'number' : columnType === 'date' ? 'date' : 'text'}
        InputLabelProps={columnType === 'date' ? { shrink: true } : undefined}
        size="small"
        fullWidth
      />
    );
  };

  const isApplyDisabled = () => {
    if (operator === 'isEmpty' || operator === 'isNotEmpty') return false;
    if (operator === 'between') return !betweenValues[0] || !betweenValues[1];
    if (operator === 'isAnyOf') return arrayValues.length === 0;
    return !value;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">
            Filter: {column?.header || column?.id}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseOutlined />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={3}>
          <TextField
            select
            label="Filter operator"
            value={operator}
            onChange={(e) => setOperator(e.target.value as FilterOperator)}
            size="small"
            fullWidth
          >
            {availableOperators.map((op) => (
              <MenuItem key={op.value} value={op.value}>
                {op.label}
              </MenuItem>
            ))}
          </TextField>

          {renderValueInput()}
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClearFilter} color="secondary">
          Clear Filter
        </Button>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button 
          onClick={handleApplyFilter} 
          variant="contained" 
          disabled={isApplyDisabled()}
        >
          Apply Filter
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FilterDialog;
