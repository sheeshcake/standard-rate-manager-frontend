# Advanced DataTable Component

A powerful, reusable table component built with TanStack Table and React, featuring advanced filtering, sorting, infinite scroll, and column management capabilities.

## ✨ Key Benefits

- **Simple to Use**: Just provide columns and a data fetcher - that's it!
- **Better UX**: Skeleton loading maintains table structure instead of hiding content
- **Column Filter Popups**: Easy-to-use filter popups that appear when clicking filter icons
- **Zero Configuration**: Works out of the box with sensible defaults
- **Fully Customizable**: Every aspect can be configured when needed

## 🚀 Quick Start

The simplest possible usage:

```tsx
import DataTable from 'components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

// 1. Define your columns
const columns: ColumnDef<YourDataType>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { type: 'string' }, // This enables proper filtering
  },
  {
    accessorKey: 'email',
    header: 'Email',
    meta: { type: 'string' },
  },
];

// 2. Create a data fetcher function
const fetchData = async (params) => {
  const response = await fetch('/api/data', {
    method: 'POST',
    body: JSON.stringify(params)
  });
  return response.json();
};

// 3. Use the component
<DataTable
  columns={columns}
  dataFetcher={fetchData}
/>
```

That's it! You get filtering, sorting, search, and infinite scroll automatically.

## Features

### 🚀 Core Features
- **Infinite Scroll**: Seamless data loading with virtual scrolling
- **Skeleton Loading**: Maintains table structure with skeleton animations during loading/filtering
- **Column Filter Popups**: Click filter icons to open easy-to-use filter popups (not modals!)
- **Advanced Filtering**: Column-specific filters with multiple operators
- **Global Search**: Search across all columns simultaneously
- **Multi-Column Sorting**: Sort by multiple columns with priority order
- **Column Management**: Show/hide columns with persistent preferences
- **Row Selection**: Single and multi-row selection with bulk operations
- **Responsive Design**: Works on all screen sizes

### 🎛️ Filter Operators
- `contains` - Text contains value
- `equals` - Exact match
- `startsWith` - Text starts with value
- `endsWith` - Text ends with value
- `isEmpty` - Field is empty
- `isNotEmpty` - Field is not empty
- `greaterThan` - Numeric greater than
- `lessThan` - Numeric less than
- `greaterThanOrEqual` - Numeric greater than or equal
- `lessThanOrEqual` - Numeric less than or equal
- `between` - Numeric between two values
- `isAnyOf` - Value is one of multiple options

### 📊 Data Types Support
- **String**: Text-based filtering with text operators
- **Number**: Numeric filtering with comparison operators
- **Date**: Date-based filtering and sorting
- **Boolean**: True/false filtering

### 🎭 Loading States
- **Initial Loading**: Shows a complete skeleton table for first-time data loading
- **Filter/Search Loading**: Shows skeleton rows only while keeping headers, toolbar, and controls visible and functional
- **Infinite Scroll Loading**: Shows loading indicator at the bottom for new pages
- **Refresh Loading**: Shows small loading indicator in toolbar while maintaining data visibility

The key UX improvement is that during filtering, searching, or refreshing, only the table rows show skeleton loading while all headers, controls, and navigation remain fully visible and interactive.

## Installation

The component uses the following dependencies:

```bash
yarn add @tanstack/react-table @tanstack/react-virtual @tanstack/react-query
yarn add @mui/material @ant-design/icons
```

## Basic Usage

```tsx
import DataTable from 'components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

// Define your columns
const columns: ColumnDef<YourDataType>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
    meta: { type: 'string' },
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    meta: { type: 'number' },
  },
  // ... more columns
];

// Define your data fetcher
const fetchData = async (params) => {
  const response = await api.getData(params);
  return {
    data: response.items,
    total: response.total,
    page: response.page,
    pageSize: response.pageSize,
    hasNextPage: response.hasMore,
  };
};

// Use the component
<DataTable
  columns={columns}
  dataFetcher={fetchData}
  config={{
    enableSorting: true,
    enableFiltering: true,
    enableRowSelection: true,
    enableInfiniteScroll: true,
    pageSize: 50,
    height: 600,
  }}
  onRowClick={(row) => console.log('Clicked:', row)}
  onRowSelect={(rows) => console.log('Selected:', rows)}
/>
```

## Column Configuration

```tsx
const columns: ColumnDef<DataType>[] = [
  {
    accessorKey: 'fieldName',
    header: 'Display Name',
    meta: {
      type: 'string',              // Data type for filtering
      title: 'Full Column Title',  // Used in column settings
      description: 'Column help',  // Shown in column settings
      defaultHidden: false,        // Hide by default
    },
    size: 150,                     // Column width
    enableSorting: true,           // Allow sorting
    enableColumnFilter: true,      // Allow filtering
    cell: ({ getValue, row }) => {
      // Custom cell rendering
      return <CustomCell value={getValue()} row={row} />;
    },
  },
];
```

## Data Fetcher Function

The `dataFetcher` function receives filter, sorting, and pagination parameters:

```tsx
const fetchData: DataFetcher<YourType> = async (params) => {
  const {
    page,           // Current page (1-based)
    pageSize,       // Items per page
    sorting,        // Array of sort objects
    filters,        // Array of filter objects
    globalFilter,   // Global search term
  } = params;

  // Make API call with parameters
  const response = await apiCall({
    page,
    limit: pageSize,
    sort: sorting.map(s => `${s.id}:${s.desc ? 'desc' : 'asc'}`),
    filter: filters.map(f => `${f.id}:${f.operator}:${f.value}`),
    search: globalFilter,
  });

  return {
    data: response.items,
    total: response.totalCount,
    page: response.currentPage,
    pageSize: response.pageSize,
    hasNextPage: response.hasMorePages,
  };
};
```

## Configuration Options

```tsx
interface DataTableConfig {
  enableSorting?: boolean;         // Enable column sorting
  enableFiltering?: boolean;       // Enable column filtering
  enableColumnResizing?: boolean;  // Enable column resizing
  enableColumnReordering?: boolean;// Enable column reordering
  enableRowSelection?: boolean;    // Enable row selection
  enableMultiSort?: boolean;       // Enable multi-column sorting
  enableGlobalFilter?: boolean;    // Enable global search
  pageSize?: number;              // Items per page (default: 50)
  enableInfiniteScroll?: boolean; // Enable infinite scroll
  height?: number | string;       // Table container height
}
```

## Advanced Usage with Hooks

```tsx
import { useTableState, useTableActions } from 'components/DataTable';

const MyComponent = () => {
  // Manage table state
  const tableState = useTableState({
    sorting: [{ id: 'name', desc: false }],
    columnVisibility: { createdAt: false },
  });

  // Handle bulk actions
  const { executeAction, canExecuteAction } = useTableActions(
    selectedRows,
    (action, rows) => {
      switch (action) {
        case 'delete':
          handleBulkDelete(rows);
          break;
        case 'export':
          handleExport(rows);
          break;
      }
    }
  );

  return (
    <DataTable
      columns={columns}
      dataFetcher={fetchData}
      initialSorting={tableState.sorting}
      initialColumnVisibility={tableState.columnVisibility}
      onRowSelect={tableActions.setSelectedRows}
      // ... other props
    />
  );
};
```

## Styling and Theming

The component uses Material-UI theming and can be customized:

```tsx
// Custom styles
<DataTable
  className="my-custom-table"
  config={{
    height: '100vh',
    // ... other config
  }}
/>
```

```css
.my-custom-table {
  /* Custom table styles */
}

.my-custom-table .MuiTableHead-root {
  /* Custom header styles */
}
```

## API Response Format

Your API should return data in this format:

```typescript
interface ApiResponse<T> {
  data: T[];              // Array of items for current page
  total: number;          // Total number of items
  page: number;           // Current page number
  pageSize: number;       // Items per page
  hasNextPage: boolean;   // Whether more pages exist
}
```

## Performance Considerations

- **Virtual Scrolling**: Only visible rows are rendered
- **Debounced Filtering**: API calls are debounced to reduce server load
- **Caching**: Uses TanStack Query for intelligent caching
- **Pagination**: Loads data in chunks for better performance

## Examples

See the demo pages for complete examples:
- `/demo/advanced-table` - Basic implementation
- `/demo/enhanced-table` - Advanced features with bulk operations

## Component Architecture

```
DataTable/
├── DataTable.tsx          # Main table component
├── FilterDialog.tsx       # Column filter dialog
├── ColumnSettings.tsx     # Column visibility settings
├── types.ts              # TypeScript definitions
├── utils.ts              # Utility functions
├── hooks/
│   └── index.ts          # Table management hooks
└── index.ts              # Exports
```

## Dependencies

- `@tanstack/react-table` - Table logic and state management
- `@tanstack/react-virtual` - Virtual scrolling
- `@tanstack/react-query` - Data fetching and caching
- `@mui/material` - UI components
- `@ant-design/icons` - Icons

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers with modern JS support
