import { useMemo, useState } from "react";

import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TablePagination,
  Typography,
} from "@mui/material";

import StatusChip from "../../atoms/StatusChip/StatusChip";
import AttendanceProgress from "../../atoms/AttendanceProgress/AttendanceProgress";
import { dataGridStyles, dataGridHeaderCellStyles } from "../../../themes/theme";

import type { DataGridConfig, GridRow, GridSorting } from "./dataGridTypes";

type DataGridProps = {
  config: DataGridConfig;
};

export default function DataGrid({ config }: DataGridProps) {
  // ==========================================
  // 1. SORTING STATE
  // ==========================================

  const [sorting, setSorting] = useState<GridSorting>(config.sorting);

  // ==========================================
  // 2. PAGINATION STATE
  // ==========================================

  // MUI TablePagination uses zero-based page numbers
  const [page, setPage] = useState(Math.max(0, config.pagination.currentPage - 1));

  const [rowsPerPage, setRowsPerPage] = useState(config.pagination.pageSize);

  // ==========================================
  // 3. HANDLE SORTING
  // ==========================================

  const handleSort = (field: string) => {
    setSorting((previous) => ({
      field,
      direction: previous.field === field && previous.direction === "asc" ? "desc" : "asc",
    }));

    // Return to first page after sorting
    setPage(0);
  };

  // ==========================================
  // 4. SORT DATA
  // ==========================================

  const sortedRows = useMemo(() => {
    const rows = [...config.rows];

    rows.sort((a, b) => {
      const aValue = a[sorting.field];
      const bValue = b[sorting.field];

      if (aValue == null || bValue == null) {
        return 0;
      }

      let comparison = 0;

      if (typeof aValue === "number" && typeof bValue === "number") {
        comparison = aValue - bValue;
      } else {
        comparison = String(aValue).localeCompare(String(bValue), undefined, {
          numeric: true,
          sensitivity: "base",
        });
      }

      return sorting.direction === "asc" ? comparison : -comparison;
    });

    return rows;
  }, [config.rows, sorting]);

  // ==========================================
  // 5. PAGINATE DATA
  // ==========================================

  const paginatedRows = useMemo(() => {
    const startIndex = page * rowsPerPage;

    return sortedRows.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedRows, page, rowsPerPage]);

  // ==========================================
  // 6. HANDLE PAGE CHANGE
  // ==========================================

  const handlePageChange = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  // ==========================================
  // 7. HANDLE ROWS PER PAGE
  // ==========================================

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  // ==========================================
  // 8. RENDER CELL CONTENT
  // ==========================================

  const renderCell = (row: GridRow, field: string, type?: string) => {
    const value = row[field];

    if (type === "status") {
      if (value === "Active" || value === "Pending" || value === "Rejected") {
        return <StatusChip status={value} />;
      }
    }

    if (type === "attendance") {
      return <AttendanceProgress value={Number(value) || 0} />;
    }

    return <Typography sx={dataGridStyles.cellText}>{value ?? ""}</Typography>;
  };

  // ==========================================
  // 9. RENDER DATA GRID
  // ==========================================

  return (
    <Box sx={dataGridStyles.root}>
      {/* TABLE */}

      <TableContainer>
        <Table sx={dataGridStyles.table}>
          {/* TABLE HEADER */}

          <TableHead>
            <TableRow sx={dataGridStyles.headerRow}>
              {config.columns.map((column) => (
                <TableCell key={column.field} sx={dataGridHeaderCellStyles(column.width)}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={sorting.field === column.field}
                      direction={sorting.field === column.field ? sorting.direction : "asc"}
                      onClick={() => handleSort(column.field)}
                      sx={dataGridStyles.headerText}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    <Typography sx={dataGridStyles.headerText}>{column.label}</Typography>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          {/* TABLE BODY */}

          <TableBody>
            {paginatedRows.map((row) => (
              <TableRow key={row.id} sx={dataGridStyles.bodyRow}>
                {config.columns.map((column) => (
                  <TableCell key={column.field} sx={dataGridStyles.bodyCell}>
                    {renderCell(row, column.field, column.type)}
                  </TableCell>
                ))}
              </TableRow>
            ))}

            {/* EMPTY STATE */}

            {paginatedRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={config.columns.length} align="center">
                  No records found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* PAGINATION */}

      <TablePagination
        component="div"
        count={config.rows.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Rows per page"
        sx={dataGridStyles.pagination}
      />
    </Box>
  );
}
