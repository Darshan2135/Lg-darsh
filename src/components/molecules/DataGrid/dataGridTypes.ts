// ==========================================
// 1. SUPPORTED CELL TYPES
// ==========================================

export type CellType = "text" | "status" | "attendance";

// ==========================================
// 2. COLUMN CONFIGURATION
// ==========================================

export type GridColumn = {
  field: string;
  label: string;
  type?: CellType;
  sortable?: boolean;
  width?: number;
};

// ==========================================
// 3. ROW DATA
// ==========================================

export type GridRow = {
  id: string | number;
  [key: string]: string | number;
};

// ==========================================
// 4. SORTING CONFIGURATION
// ==========================================

export type GridSorting = {
  field: string;
  direction: "asc" | "desc";
};

// ==========================================
// 5. PAGINATION CONFIGURATION
// ==========================================

export type GridPagination = {
  pageSize: number;
  currentPage: number;
};

// ==========================================
// 6. COMPLETE DATA GRID CONFIGURATION
// ==========================================

export type DataGridConfig = {
  columns: GridColumn[];
  sorting: GridSorting;
  pagination: GridPagination;
  rows: GridRow[];
};
