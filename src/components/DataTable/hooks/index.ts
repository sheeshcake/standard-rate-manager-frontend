import { useState, useCallback, useMemo } from 'react';
import { SortingState, ColumnFiltersState } from '@tanstack/react-table';
import { ColumnFilter, ColumnVisibilityState } from '../types';

// Hook for managing table state
export const useTableState = (initialState?: {
  sorting?: SortingState;
  columnFilters?: ColumnFiltersState;
  globalFilter?: string;
  columnVisibility?: ColumnVisibilityState;
}) => {
  const [sorting, setSorting] = useState<SortingState>(initialState?.sorting || []);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(initialState?.columnFilters || []);
  const [globalFilter, setGlobalFilter] = useState(initialState?.globalFilter || '');
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>(initialState?.columnVisibility || {});
  const [rowSelection, setRowSelection] = useState({});

  const resetFilters = useCallback(() => {
    setColumnFilters([]);
    setGlobalFilter('');
  }, []);

  const resetSorting = useCallback(() => {
    setSorting([]);
  }, []);

  const resetState = useCallback(() => {
    resetFilters();
    resetSorting();
    setRowSelection({});
  }, [resetFilters, resetSorting]);

  return {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    globalFilter,
    setGlobalFilter,
    columnVisibility,
    setColumnVisibility,
    rowSelection,
    setRowSelection,
    resetFilters,
    resetSorting,
    resetState,
  };
};

// Hook for column management
export const useColumnManagement = (columns: any[]) => {
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());

  const visibleColumns = useMemo(() => {
    return columns.filter(column => {
      const id = column.id || column.accessorKey;
      return !hiddenColumns.has(id);
    });
  }, [columns, hiddenColumns]);

  const toggleColumn = useCallback((columnId: string) => {
    setHiddenColumns(prev => {
      const newSet = new Set(prev);
      if (newSet.has(columnId)) {
        newSet.delete(columnId);
      } else {
        newSet.add(columnId);
      }
      return newSet;
    });
  }, []);

  const showAllColumns = useCallback(() => {
    setHiddenColumns(new Set());
  }, []);

  const hideAllColumns = useCallback(() => {
    const allColumnIds = columns.map(column => column.id || column.accessorKey).filter(Boolean);
    setHiddenColumns(new Set(allColumnIds));
  }, [columns]);

  return {
    visibleColumns,
    hiddenColumns,
    toggleColumn,
    showAllColumns,
    hideAllColumns,
  };
};

// Hook for row selection management
export const useRowSelection = <T extends Record<string, any>>() => {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [selectionModel, setSelectionModel] = useState({});

  const selectRow = useCallback((row: T) => {
    setSelectedRows(prev => {
      const exists = prev.find(r => r.id === row.id);
      if (exists) {
        return prev.filter(r => r.id !== row.id);
      }
      return [...prev, row];
    });
  }, []);

  const selectAllRows = useCallback((rows: T[]) => {
    setSelectedRows(rows);
    const newSelectionModel: Record<string, boolean> = {};
    rows.forEach((row, index) => {
      newSelectionModel[index] = true;
    });
    setSelectionModel(newSelectionModel);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRows([]);
    setSelectionModel({});
  }, []);

  const isRowSelected = useCallback((row: T) => {
    return selectedRows.some(r => r.id === row.id);
  }, [selectedRows]);

  return {
    selectedRows,
    selectionModel,
    setSelectionModel,
    selectRow,
    selectAllRows,
    clearSelection,
    isRowSelected,
  };
};

// Hook for table preferences (localStorage persistence)
export const useTablePreferences = (tableId: string) => {
  const getStorageKey = (key: string) => `table-${tableId}-${key}`;

  const getPreference = useCallback((key: string, defaultValue: any) => {
    try {
      const stored = localStorage.getItem(getStorageKey(key));
      return stored ? JSON.parse(stored) : defaultValue;
    } catch {
      return defaultValue;
    }
  }, [tableId]);

  const setPreference = useCallback((key: string, value: any) => {
    try {
      localStorage.setItem(getStorageKey(key), JSON.stringify(value));
    } catch {
      // Handle localStorage errors silently
    }
  }, [tableId]);

  const removePreference = useCallback((key: string) => {
    try {
      localStorage.removeItem(getStorageKey(key));
    } catch {
      // Handle localStorage errors silently
    }
  }, [tableId]);

  return {
    getPreference,
    setPreference,
    removePreference,
  };
};

// Hook for table actions (bulk operations)
export const useTableActions = <T extends Record<string, any>>(
  selectedRows: T[],
  onAction?: (action: string, rows: T[]) => void
) => {
  const executeAction = useCallback((action: string) => {
    if (selectedRows.length > 0 && onAction) {
      onAction(action, selectedRows);
    }
  }, [selectedRows, onAction]);

  const canExecuteAction = useMemo(() => {
    return selectedRows.length > 0;
  }, [selectedRows]);

  const getActionLabel = useCallback((action: string) => {
    const count = selectedRows.length;
    return `${action} ${count} item${count === 1 ? '' : 's'}`;
  }, [selectedRows]);

  return {
    executeAction,
    canExecuteAction,
    getActionLabel,
    selectedCount: selectedRows.length,
  };
};
