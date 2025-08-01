import { ColumnDef, SortingState, ColumnFiltersState } from '@tanstack/react-table';

// Base data table configuration
export interface DataTableConfig {
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableColumnResizing?: boolean;
  enableColumnReordering?: boolean;
  enableRowSelection?: boolean;
  enableMultiSort?: boolean;
  enableGlobalFilter?: boolean;
  pageSize?: number;
  enableInfiniteScroll?: boolean;
  height?: number | string;
}

// Column visibility settings
export interface ColumnVisibilityState {
  [key: string]: boolean;
}

// Filter operators similar to MUI DataTable
export type FilterOperator = 
  | 'contains'
  | 'equals'
  | 'startsWith'
  | 'endsWith'
  | 'isEmpty'
  | 'isNotEmpty'
  | 'greaterThan'
  | 'lessThan'
  | 'greaterThanOrEqual'
  | 'lessThanOrEqual'
  | 'between'
  | 'isAnyOf';

// Column filter configuration
export interface ColumnFilter {
  id: string;
  value: any;
  operator?: FilterOperator;
}

// API filter parameters
export interface ApiFilterParams {
  page?: number;
  pageSize?: number;
  sorting?: SortingState;
  filters?: ColumnFilter[];
  globalFilter?: string;
  search?: string;
}

// API response structure
export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

// Data fetcher function type
export type DataFetcher<T> = (params: ApiFilterParams) => Promise<ApiResponse<T>>;

// Main data table props
export interface DataTableProps<T = Record<string, any>> {
  columns: ColumnDef<T>[];
  dataFetcher: DataFetcher<T>;
  config?: DataTableConfig;
  initialFilters?: ColumnFilter[];
  initialSorting?: SortingState;
  initialColumnVisibility?: ColumnVisibilityState;
  onRowClick?: (row: T) => void;
  onRowSelect?: (selectedRows: T[]) => void;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  className?: string;
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
}

// Column settings dialog props
export interface ColumnSettingsProps {
  open: boolean;
  onClose: () => void;
  columns: ColumnDef<any>[];
  columnVisibility: ColumnVisibilityState;
  onColumnVisibilityChange: (visibility: ColumnVisibilityState) => void;
}

// Filter dialog props
export interface FilterDialogProps {
  open: boolean;
  onClose: () => void;
  column: any | null;
  onFilterChange: (filter: ColumnFilter | null) => void;
  currentFilter?: ColumnFilter;
}

// Export all filter operators for reuse
export const FILTER_OPERATORS: { value: FilterOperator; label: string; types: string[] }[] = [
  { value: 'contains', label: 'Contains', types: ['string'] },
  { value: 'equals', label: 'Equals', types: ['string', 'number', 'boolean'] },
  { value: 'startsWith', label: 'Starts with', types: ['string'] },
  { value: 'endsWith', label: 'Ends with', types: ['string'] },
  { value: 'isEmpty', label: 'Is empty', types: ['string'] },
  { value: 'isNotEmpty', label: 'Is not empty', types: ['string'] },
  { value: 'greaterThan', label: 'Greater than', types: ['number', 'date'] },
  { value: 'lessThan', label: 'Less than', types: ['number', 'date'] },
  { value: 'greaterThanOrEqual', label: 'Greater than or equal', types: ['number', 'date'] },
  { value: 'lessThanOrEqual', label: 'Less than or equal', types: ['number', 'date'] },
  { value: 'between', label: 'Between', types: ['number', 'date'] },
  { value: 'isAnyOf', label: 'Is any of', types: ['string', 'number'] },
];
