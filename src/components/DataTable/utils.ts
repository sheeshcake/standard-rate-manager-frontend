import { useMemo, useState, useEffect } from 'react';
import { ColumnFilter, FilterOperator, FILTER_OPERATORS } from './types';

// Filter functions that match MUI DataTable behavior
export const filterFunctions = {
  contains: (value: any, filterValue: string) => 
    String(value).toLowerCase().includes(String(filterValue).toLowerCase()),
  
  equals: (value: any, filterValue: any) => 
    String(value).toLowerCase() === String(filterValue).toLowerCase(),
  
  startsWith: (value: any, filterValue: string) => 
    String(value).toLowerCase().startsWith(String(filterValue).toLowerCase()),
  
  endsWith: (value: any, filterValue: string) => 
    String(value).toLowerCase().endsWith(String(filterValue).toLowerCase()),
  
  isEmpty: (value: any) => 
    value === null || value === undefined || String(value).trim() === '',
  
  isNotEmpty: (value: any) => 
    value !== null && value !== undefined && String(value).trim() !== '',
  
  greaterThan: (value: any, filterValue: any) => {
    const numValue = Number(value);
    const numFilter = Number(filterValue);
    return !isNaN(numValue) && !isNaN(numFilter) && numValue > numFilter;
  },
  
  lessThan: (value: any, filterValue: any) => {
    const numValue = Number(value);
    const numFilter = Number(filterValue);
    return !isNaN(numValue) && !isNaN(numFilter) && numValue < numFilter;
  },
  
  greaterThanOrEqual: (value: any, filterValue: any) => {
    const numValue = Number(value);
    const numFilter = Number(filterValue);
    return !isNaN(numValue) && !isNaN(numFilter) && numValue >= numFilter;
  },
  
  lessThanOrEqual: (value: any, filterValue: any) => {
    const numValue = Number(value);
    const numFilter = Number(filterValue);
    return !isNaN(numValue) && !isNaN(numFilter) && numValue <= numFilter;
  },
  
  between: (value: any, filterValue: [any, any]) => {
    const numValue = Number(value);
    const [min, max] = filterValue.map(Number);
    return !isNaN(numValue) && !isNaN(min) && !isNaN(max) && numValue >= min && numValue <= max;
  },
  
  isAnyOf: (value: any, filterValue: any[]) => 
    filterValue.some(fv => String(value).toLowerCase() === String(fv).toLowerCase()),
};

// Hook to get available filter operators for a column
export const useColumnFilterOperators = (columnType: string = 'string') => {
  return useMemo(() => {
    return FILTER_OPERATORS.filter(operator => 
      operator.types.includes(columnType)
    );
  }, [columnType]);
};

// Apply filter to a value
export const applyFilter = (value: any, filter: ColumnFilter): boolean => {
  const { operator = 'contains', value: filterValue } = filter;
  
  if (filterValue === null || filterValue === undefined || filterValue === '') {
    return true; // No filter applied
  }
  
  const filterFunction = filterFunctions[operator];
  if (!filterFunction) {
    return true; // Unknown operator, don't filter
  }
  
  return filterFunction(value, filterValue);
};

// Convert TanStack Table column filters to API format
export const convertFiltersToApi = (columnFilters: any[]): ColumnFilter[] => {
  return columnFilters.map(filter => ({
    id: filter.id,
    value: filter.value,
    operator: filter.operator || 'contains'
  }));
};

// Get column data type from column definition
export const getColumnDataType = (column: any): string => {
  // Handle null or undefined column
  if (!column) {
    return 'string';
  }
  
  // Try to infer from column meta or default to string
  if (column.meta?.type) {
    return column.meta.type;
  }
  
  // Try to infer from column id/accessor
  const id = column.id || column.accessorKey || '';
  if (id.includes('date') || id.includes('time')) return 'date';
  if (id.includes('price') || id.includes('amount') || id.includes('count')) return 'number';
  if (id.includes('active') || id.includes('enabled')) return 'boolean';
  
  return 'string';
};

// Debounce hook for API calls
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
