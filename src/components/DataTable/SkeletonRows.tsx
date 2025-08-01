import React from 'react';
import { TableRow, TableCell, Skeleton } from '@mui/material';

interface SkeletonRowsProps {
  columns: number;
  rows?: number;
  height?: number; // Height per row to match actual table rows
}

const getSkeletonVariant = (colIndex: number) => {
  // Create different skeleton patterns based on column index
  const patterns = [
    { width: '70%', height: 20 }, // Text
    { width: '45%', height: 16 }, // Short text
    { width: '85%', height: 20 }, // Long text
    { width: '30%', height: 24 }, // Chip/Badge
    { width: '60%', height: 18 }, // Medium text
  ];
  return patterns[colIndex % patterns.length];
};

const SkeletonRows: React.FC<SkeletonRowsProps> = ({ columns, rows = 10, height = 50 }) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow 
          key={`skeleton-${rowIndex}`} 
          hover
          sx={{ 
            height: `${height}px`,
            minHeight: `${height}px`,
            maxHeight: `${height}px`,
          }}
        >
          {Array.from({ length: columns }).map((_, colIndex) => {
            const pattern = getSkeletonVariant(colIndex);
            return (
              <TableCell key={colIndex} sx={{ py: 1.5 }}>
                <Skeleton 
                  variant="text" 
                  width={pattern.width}
                  height={pattern.height}
                  animation="wave"
                  sx={{ 
                    // Add slight delay per row for a wave effect
                    animationDelay: `${rowIndex * 50}ms`
                  }}
                />
              </TableCell>
            );
          })}
        </TableRow>
      ))}
    </>
  );
};

export default SkeletonRows;
