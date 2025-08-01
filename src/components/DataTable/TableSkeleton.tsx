import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
  Typography,
} from '@mui/material';

interface TableSkeletonProps {
  columns: number;
  rows?: number;
  height?: number | string;
  showHeader?: boolean;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({
  columns,
  rows = 10,
  height = 400,
  showHeader = true,
}) => {
  return (
    <Paper variant="outlined">
      <TableContainer sx={{ height, overflow: 'auto' }}>
        <Table stickyHeader size="small" sx={{ tableLayout: 'fixed' }}>
          {showHeader && (
            <TableHead>
              <TableRow>
                {Array.from({ length: columns }).map((_, index) => (
                  <TableCell key={index}>
                    <Skeleton variant="text" width="80%" height={24} />
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
          )}
          <TableBody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <TableCell key={colIndex} sx={{ py: 1 }}>
                    <Skeleton 
                      variant="text" 
                      width={`${60 + Math.random() * 40}%`} 
                      height={20}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default TableSkeleton;
