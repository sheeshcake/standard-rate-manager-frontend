import React, { useState, useEffect } from 'react';
import {
  Popover,
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  IconButton,
  Chip,
  Divider,
} from '@mui/material';
import { ClearOutlined, CheckOutlined } from '@ant-design/icons';

import { ColumnFilter, FilterOperator } from './types';
import { useColumnFilterOperators, getColumnDataType } from './utils';

interface ColumnFilterPopupProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  column: any;
  onFilterChange: (filter: ColumnFilter | null) => void;
  currentFilter?: ColumnFilter;
}

const ColumnFilterPopup: React.FC<ColumnFilterPopupProps> = ({
  anchorEl,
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
    let filterValue: any = value;

    if (operator === 'between') {
      filterValue = [betweenValues[0], betweenValues[1]];
    } else if (operator === 'isAnyOf') {
      filterValue = arrayValues;
    }

    onFilterChange({
      id: column.id,
      operator,
      value: filterValue,
    });
    onClose();
  };

  const handleClearFilter = () => {
    onFilterChange(null);
    resetForm();
    onClose();
  };

  const handleAddArrayValue = () => {
    if (newArrayValue.trim() && !arrayValues.includes(newArrayValue.trim())) {
      setArrayValues([...arrayValues, newArrayValue.trim()]);
      setNewArrayValue('');
    }
  };

  const handleRemoveArrayValue = (valueToRemove: string) => {
    setArrayValues(arrayValues.filter(v => v !== valueToRemove));
  };

  const renderValueInput = () => {
    if (operator === 'isEmpty' || operator === 'isNotEmpty') {
      return null;
    }

    if (operator === 'between') {
      return (
        <Box display="flex" gap={1} alignItems="center">
          <TextField
            size="small"
            placeholder="Min"
            value={betweenValues[0]}
            onChange={(e) => setBetweenValues([e.target.value, betweenValues[1]])}
            type={columnType === 'number' ? 'number' : 'text'}
          />
          <Typography variant="body2">to</Typography>
          <TextField
            size="small"
            placeholder="Max"
            value={betweenValues[1]}
            onChange={(e) => setBetweenValues([betweenValues[0], e.target.value])}
            type={columnType === 'number' ? 'number' : 'text'}
          />
        </Box>
      );
    }

    if (operator === 'isAnyOf') {
      return (
        <Box>
          <Box display="flex" gap={1} mb={1}>
            <TextField
              size="small"
              placeholder="Add value"
              value={newArrayValue}
              onChange={(e) => setNewArrayValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddArrayValue()}
              sx={{ flexGrow: 1 }}
            />
            <Button size="small" onClick={handleAddArrayValue} disabled={!newArrayValue.trim()}>
              Add
            </Button>
          </Box>
          <Box display="flex" flexWrap="wrap" gap={0.5}>
            {arrayValues.map((val, index) => (
              <Chip
                key={index}
                label={val}
                size="small"
                onDelete={() => handleRemoveArrayValue(val)}
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>
        </Box>
      );
    }

    return (
      <TextField
        size="small"
        fullWidth
        placeholder="Enter filter value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type={columnType === 'number' ? 'number' : columnType === 'date' ? 'date' : 'text'}
        InputLabelProps={columnType === 'date' ? { shrink: true } : undefined}
      />
    );
  };

  if (!column) return null;

  const columnName = typeof column.columnDef.header === 'string' 
    ? column.columnDef.header 
    : column.id;

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      PaperProps={{
        sx: { p: 2, minWidth: 280, maxWidth: 350 }
      }}
    >
      <Box>
        <Typography variant="subtitle2" gutterBottom>
          Filter: {columnName}
        </Typography>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box display="flex" flexDirection="column" gap={2}>
          {/* Operator selection */}
          <TextField
            select
            size="small"
            label="Condition"
            value={operator}
            onChange={(e) => setOperator(e.target.value as FilterOperator)}
            fullWidth
          >
            {availableOperators.map((op) => (
              <MenuItem key={op.value} value={op.value}>
                {op.label}
              </MenuItem>
            ))}
          </TextField>

          {/* Value input */}
          {renderValueInput()}

          {/* Action buttons */}
          <Box display="flex" gap={1} justifyContent="flex-end">
            <Button
              size="small"
              onClick={handleClearFilter}
              startIcon={<ClearOutlined />}
              disabled={!currentFilter}
            >
              Clear
            </Button>
            <Button
              size="small"
              variant="contained"
              onClick={handleApplyFilter}
              startIcon={<CheckOutlined />}
              disabled={
                (operator !== 'isEmpty' && operator !== 'isNotEmpty') &&
                (operator === 'between' 
                  ? !betweenValues[0] || !betweenValues[1]
                  : operator === 'isAnyOf'
                  ? arrayValues.length === 0
                  : !value)
              }
            >
              Apply
            </Button>
          </Box>
        </Box>
      </Box>
    </Popover>
  );
};

export default ColumnFilterPopup;
