import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  flexRender,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useInfiniteQuery } from '@tanstack/react-query';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Toolbar,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Tooltip,
  Checkbox,
} from '@mui/material';
import {
  SearchOutlined,
  FilterOutlined,
  SettingOutlined,
  SortAscendingOutlined,
  SortDescendingOutlined,
  ReloadOutlined,
  ClearOutlined,
} from '@ant-design/icons';

import { DataTableProps, ColumnFilter, ColumnVisibilityState, ApiFilterParams } from './types';
import { useDebounce, convertFiltersToApi, applyFilter } from './utils';
import ColumnFilterPopup from './ColumnFilterPopup';
import ColumnSettings from './ColumnSettings';
import SkeletonRows from './SkeletonRows';

const DataTable = <T extends Record<string, any>>({
  columns,
  dataFetcher,
  config = {},
  initialFilters = [],
  initialSorting = [],
  initialColumnVisibility = {},
  onRowClick,
  onRowSelect,
  loading: externalLoading = false,
  error: externalError = null,
  emptyMessage = 'No data available',
  className,
  globalFilter: externalGlobalFilter,
  onGlobalFilterChange,
}: DataTableProps<T>) => {
  // State management
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [internalGlobalFilter, setInternalGlobalFilter] = useState('');
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>(initialColumnVisibility);
  const [rowSelection, setRowSelection] = useState({});

  // Use external global filter if provided, otherwise use internal
  const globalFilter = externalGlobalFilter !== undefined ? externalGlobalFilter : internalGlobalFilter;
  const setGlobalFilter = onGlobalFilterChange || setInternalGlobalFilter;
  
  // Dialog states
  const [filterPopupOpen, setFilterPopupOpen] = useState(false);
  const [filterAnchorEl, setFilterAnchorEl] = useState<HTMLElement | null>(null);
  const [selectedColumn, setSelectedColumn] = useState<any>(null);
  const [columnSettingsOpen, setColumnSettingsOpen] = useState(false);
  
  // Refs
  const tableContainerRef = useRef<HTMLDivElement>(null);
  
  // Configuration with defaults
  const tableConfig = {
    enableSorting: true,
    enableFiltering: true,
    enableColumnResizing: false,
    enableColumnReordering: false,
    enableRowSelection: false,
    enableMultiSort: false,
    enableGlobalFilter: true,
    pageSize: 50,
    enableInfiniteScroll: true,
    height: 600,
    ...config,
  };

  // Debounced search
  const debouncedGlobalFilter = useDebounce(globalFilter, 300);
  const debouncedColumnFilters = useDebounce(columnFilters, 300);

  // Convert internal filters to API format
  const apiFilters = useMemo(() => {
    return convertFiltersToApi(debouncedColumnFilters);
  }, [debouncedColumnFilters]);

  // Infinite query for data fetching
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ['table-data', apiFilters, sorting, debouncedGlobalFilter],
    queryFn: async ({ pageParam = 1 }) => {
      const params: ApiFilterParams = {
        page: pageParam,
        pageSize: tableConfig.pageSize,
        sorting,
        filters: apiFilters,
        globalFilter: debouncedGlobalFilter,
      };
      return dataFetcher(params);
    },
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    enabled: !externalLoading && !externalError,
  });

  // Flatten data from all pages
  const flatData = useMemo(() => {
    return data?.pages?.flatMap(page => page.data) ?? [];
  }, [data]);

  const totalDBRowCount = data?.pages?.[0]?.total ?? 0;
  const totalFetched = flatData.length;

  // Table columns with filtering
  const tableColumns = useMemo(() => {
    const cols: ColumnDef<T>[] = [];

    // Row selection column
    if (tableConfig.enableRowSelection) {
      cols.push({
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
            size="small"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onChange={row.getToggleSelectedHandler()}
            size="small"
          />
        ),
        enableSorting: false,
        enableColumnFilter: false,
        size: 50,
      });
    }

    // User defined columns
    cols.push(...columns);

    return cols;
  }, [columns, tableConfig.enableRowSelection]);

  // React Table instance
  const table = useReactTable({
    data: flatData,
    columns: tableColumns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
      rowSelection,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    manualSorting: true,
    manualFiltering: true,
    manualPagination: true,
    debugTable: process.env.NODE_ENV === 'development',
    enableMultiSort: tableConfig.enableMultiSort,
    enableSorting: tableConfig.enableSorting,
    enableColumnFilters: tableConfig.enableFiltering,
    enableGlobalFilter: tableConfig.enableGlobalFilter,
    enableRowSelection: tableConfig.enableRowSelection,
  });

  // Virtualization
  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: useCallback(() => 50, []), // Use callback to prevent re-creation
    overscan: 5, // Reduce overscan to minimize twitching
    measureElement: undefined, // Disable dynamic measuring for now
  });

  // Infinite scroll effect with debouncing
  useEffect(() => {
    const virtualItems = rowVirtualizer.getVirtualItems();
    if (virtualItems.length === 0) return;

    const lastItem = virtualItems[virtualItems.length - 1];
    if (!lastItem) return;

    // Check if we're near the end and should load more
    const shouldLoadMore = lastItem.index >= rows.length - 2 && // Load when 2 items from end
      hasNextPage &&
      !isFetchingNextPage;

    if (shouldLoadMore) {
      const timeoutId = setTimeout(() => {
        fetchNextPage();
      }, 100); // Small delay to prevent rapid firing

      return () => clearTimeout(timeoutId);
    }
  }, [
    hasNextPage,
    fetchNextPage,
    rows.length,
    isFetchingNextPage,
    rowVirtualizer.getVirtualItems().length, // Only track length, not the entire array
  ]);

  // Row selection effect
  useEffect(() => {
    if (onRowSelect && tableConfig.enableRowSelection) {
      const selectedRows = table.getSelectedRowModel().flatRows.map(row => row.original);
      onRowSelect(selectedRows);
    }
  }, [rowSelection, onRowSelect, table, tableConfig.enableRowSelection]);

  // Event handlers
  const handleColumnFilter = useCallback((column: any, event: React.MouseEvent<HTMLElement>) => {
    setSelectedColumn(column);
    setFilterAnchorEl(event.currentTarget);
    setFilterPopupOpen(true);
  }, []);

  const handleFilterChange = useCallback((filter: ColumnFilter | null) => {
    if (!selectedColumn) return;

    if (filter) {
      const existingFilterIndex = columnFilters.findIndex(f => f.id === filter.id);
      if (existingFilterIndex >= 0) {
        const newFilters = [...columnFilters];
        newFilters[existingFilterIndex] = { id: filter.id, value: filter.value };
        setColumnFilters(newFilters);
      } else {
        setColumnFilters(prev => [...prev, { id: filter.id, value: filter.value }]);
      }
    } else {
      setColumnFilters(prev => prev.filter(f => f.id !== selectedColumn.id));
    }

    setFilterPopupOpen(false);
    setFilterAnchorEl(null);
    setSelectedColumn(null);
  }, [columnFilters, selectedColumn]);

  const handleClearAllFilters = useCallback(() => {
    setColumnFilters([]);
    setGlobalFilter('');
  }, []);

  const getActiveFilterCount = () => {
    return columnFilters.length + (globalFilter ? 1 : 0);
  };

  const getCurrentFilter = (columnId: string): ColumnFilter | undefined => {
    const filter = columnFilters.find(f => f.id === columnId);
    return filter ? { id: filter.id, value: filter.value, operator: 'contains' } : undefined;
  };

  // Never show complete skeleton table - always preserve real headers and controls

  // Error state
  if (externalError || isError) {
    return (
      <Alert 
        severity="error" 
        action={
          <Button color="inherit" size="small" onClick={() => refetch()}>
            Try Again
          </Button>
        }
      >
        {externalError || error?.message || 'Failed to load data'}
      </Alert>
    );
  }

  return (
    <Box className={className}>
      {/* Toolbar */}
      <Toolbar sx={{ px: 0, mb: 2 }}>
        <Box display="flex" alignItems="center" gap={2} flex={1}>
          {/* Global search */}
          {tableConfig.enableGlobalFilter && (
            <TextField
              placeholder="Search all columns..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlined />
                  </InputAdornment>
                ),
                endAdornment: globalFilter && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setGlobalFilter('')}
                    >
                      <ClearOutlined />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 250 }}
            />
          )}

          {/* Active filters */}
          {getActiveFilterCount() > 0 && (
            <Box display="flex" alignItems="center" gap={1}>
              <Chip
                label={`${getActiveFilterCount()} filter${getActiveFilterCount() === 1 ? '' : 's'} active`}
                size="small"
                variant="outlined"
                onDelete={handleClearAllFilters}
              />
            </Box>
          )}
        </Box>

        <Box display="flex" gap={1}>
          {/* Loading indicator when filtering */}
          {isLoading && data && (
            <Box display="flex" alignItems="center" mr={1}>
              <CircularProgress size={16} />
            </Box>
          )}
          
          {/* Refresh button */}
          <Tooltip title="Refresh data">
            <IconButton onClick={() => refetch()} disabled={isLoading}>
              {isLoading ? (
                <CircularProgress size={20} />
              ) : (
                <ReloadOutlined />
              )}
            </IconButton>
          </Tooltip>

          {/* Column settings */}
          <Tooltip title="Column settings">
            <IconButton onClick={() => setColumnSettingsOpen(true)}>
              <SettingOutlined />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      {/* Table */}
      <Paper variant="outlined">
        <TableContainer 
          ref={tableContainerRef}
          sx={{ 
            height: tableConfig.height,
            overflow: 'auto',
            position: 'relative',
            // Improve scroll performance
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'rgba(0,0,0,0.1)',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(0,0,0,0.3)',
              borderRadius: '4px',
            },
          }}
        >
          <Table stickyHeader size="small" sx={{ tableLayout: 'fixed' }}>
            <TableHead>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <TableCell
                      key={header.id}
                      sx={{
                        width: header.getSize(),
                        backgroundColor: 'background.paper',
                        borderBottom: 2,
                        borderColor: 'divider',
                      }}
                    >
                      <Box display="flex" alignItems="center" gap={1}>
                        {/* Header content */}
                        <Box
                          {...{
                            className: header.column.getCanSort()
                              ? 'cursor-pointer select-none'
                              : '',
                            onClick: header.column.getToggleSortingHandler(),
                          }}
                          sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 0.5,
                            cursor: header.column.getCanSort() ? 'pointer' : 'default',
                          }}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          
                          {/* Sort indicator */}
                          {header.column.getIsSorted() && (
                            <Box component="span" sx={{ ml: 0.5 }}>
                              {header.column.getIsSorted() === 'desc' ? (
                                <SortDescendingOutlined />
                              ) : (
                                <SortAscendingOutlined />
                              )}
                            </Box>
                          )}
                        </Box>

                        {/* Filter button */}
                        {tableConfig.enableFiltering && header.column.getCanFilter() && (
                          <Tooltip title="Filter column">
                            <IconButton
                              size="small"
                              onClick={(e) => handleColumnFilter(header.column, e)}
                              color={getCurrentFilter(header.column.id) ? 'primary' : 'default'}
                            >
                              <FilterOutlined />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>

            <TableBody>
              {/* Show skeleton rows for any loading state */}
              {(isLoading || externalLoading) ? (
                <SkeletonRows 
                  columns={table.getAllColumns().length} 
                  rows={Math.min(10, tableConfig.pageSize || 10)}
                  height={50} // Match the virtualized row height
                />
              ) : rowVirtualizer.getVirtualItems().length === 0 ? (
                <TableRow>
                  <TableCell colSpan={table.getAllColumns().length} align="center">
                    <Typography variant="body2" color="text.secondary" py={4}>
                      {emptyMessage}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                <>
                  {/* Top padding */}
                  {rowVirtualizer.getVirtualItems().length > 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={table.getAllColumns().length}
                        sx={{ 
                          height: `${rowVirtualizer.getVirtualItems()[0]?.start || 0}px`,
                          padding: 0,
                          border: 'none',
                        }}
                      />
                    </TableRow>
                  )}

                  {/* Virtual rows */}
                  {rowVirtualizer.getVirtualItems().map(virtualRow => {
                    const row = rows[virtualRow.index];
                    return (
                      <TableRow
                        key={row.id}
                        hover
                        selected={row.getIsSelected()}
                        onClick={() => onRowClick?.(row.original)}
                        sx={{
                          cursor: onRowClick ? 'pointer' : 'default',
                          height: `${virtualRow.size}px`,
                          minHeight: `${virtualRow.size}px`,
                          maxHeight: `${virtualRow.size}px`,
                        }}
                      >
                        {row.getVisibleCells().map(cell => (
                          <TableCell key={cell.id} sx={{ py: 1 }}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}

                  {/* Bottom padding */}
                  {rowVirtualizer.getVirtualItems().length > 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={table.getAllColumns().length}
                        sx={{ 
                          height: `${
                            rowVirtualizer.getTotalSize() -
                            (rowVirtualizer.getVirtualItems()[rowVirtualizer.getVirtualItems().length - 1]?.end || 0)
                          }px`,
                          padding: 0,
                          border: 'none',
                        }}
                      />
                    </TableRow>
                  )}

                  {/* Loading indicator for infinite scroll */}
                  {isFetchingNextPage && (
                    <TableRow>
                      <TableCell colSpan={table.getAllColumns().length} align="center">
                        <Box py={2}>
                          <CircularProgress size={20} />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                            Loading more...
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Table info */}
        <Box 
          display="flex" 
          justifyContent="space-between" 
          alignItems="center" 
          p={2}
          borderTop={1}
          borderColor="divider"
        >
          <Typography variant="body2" color="text.secondary">
            Showing {totalFetched} of {totalDBRowCount} rows
            {tableConfig.enableRowSelection && (
              <> • {Object.keys(rowSelection).length} selected</>
            )}
          </Typography>
          
          {hasNextPage && (
            <Button 
              size="small" 
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
            >
              Load More
            </Button>
          )}
        </Box>
      </Paper>

      {/* Popups & Dialogs */}
      <ColumnFilterPopup
        anchorEl={filterAnchorEl}
        open={filterPopupOpen}
        onClose={() => {
          setFilterPopupOpen(false);
          setFilterAnchorEl(null);
          setSelectedColumn(null);
        }}
        column={selectedColumn}
        onFilterChange={handleFilterChange}
        currentFilter={selectedColumn ? getCurrentFilter(selectedColumn.id) : undefined}
      />

      <ColumnSettings
        open={columnSettingsOpen}
        onClose={() => setColumnSettingsOpen(false)}
        columns={columns}
        columnVisibility={columnVisibility}
        onColumnVisibilityChange={setColumnVisibility}
      />
    </Box>
  );
};

export default DataTable;
