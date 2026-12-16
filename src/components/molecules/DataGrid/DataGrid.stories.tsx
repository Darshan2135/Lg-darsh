import type { Meta, StoryObj } from "@storybook/react";

import DataGrid from "./DataGrid";
import type { DataGridConfig } from "./dataGridTypes";

// Sample participant data
const participantRows = [
  {
    id: 1,
    name: "Anita Rao",
    programme: "Launch Girls 2025",
    status: "Active",
    attendance: 92,
    updated: "12 Mar",
  },
  {
    id: 2,
    name: "Meera Nair",
    programme: "Launch Girls 2025",
    status: "Pending",
    attendance: 64,
    updated: "10 Mar",
  },
  {
    id: 3,
    name: "Sana Khan",
    programme: "Launch Girls 2024",
    status: "Active",
    attendance: 88,
    updated: "09 Mar",
  },
  {
    id: 4,
    name: "Divya Iyer",
    programme: "Launch Girls 2024",
    status: "Rejected",
    attendance: 31,
    updated: "07 Mar",
  },
  {
    id: 5,
    name: "Priya Sharma",
    programme: "Launch Girls 2025",
    status: "Active",
    attendance: 95,
    updated: "14 Mar",
  },
  {
    id: 6,
    name: "Kavya Reddy",
    programme: "Launch Girls 2024",
    status: "Pending",
    attendance: 72,
    updated: "11 Mar",
  },
  {
    id: 7,
    name: "Neha Patel",
    programme: "Launch Girls 2025",
    status: "Active",
    attendance: 86,
    updated: "13 Mar",
  },
  {
    id: 8,
    name: "Riya Singh",
    programme: "Launch Girls 2024",
    status: "Rejected",
    attendance: 42,
    updated: "06 Mar",
  },
  {
    id: 9,
    name: "Aisha Khan",
    programme: "Launch Girls 2025",
    status: "Active",
    attendance: 91,
    updated: "15 Mar",
  },
  {
    id: 10,
    name: "Sneha Gupta",
    programme: "Launch Girls 2024",
    status: "Pending",
    attendance: 68,
    updated: "08 Mar",
  },
  {
    id: 11,
    name: "Pooja Nair",
    programme: "Launch Girls 2025",
    status: "Active",
    attendance: 89,
    updated: "16 Mar",
  },
  {
    id: 12,
    name: "Isha Mehta",
    programme: "Launch Girls 2024",
    status: "Pending",
    attendance: 75,
    updated: "05 Mar",
  },
];

// JSON-driven configuration
const gridConfig: DataGridConfig = {
  columns: [
    {
      field: "name",
      label: "Name",
      type: "text",
      sortable: true,
      width: 320,
    },
    {
      field: "programme",
      label: "Programme",
      type: "text",
      sortable: true,
      width: 260,
    },
    {
      field: "status",
      label: "Status",
      type: "status",
      sortable: true,
      width: 200,
    },
    {
      field: "attendance",
      label: "Attendance",
      type: "attendance",
      sortable: true,
      width: 240,
    },
    {
      field: "updated",
      label: "Updated",
      type: "text",
      sortable: true,
      width: 212,
    },
  ],

  sorting: {
    field: "name",
    direction: "asc",
  },

  pagination: {
    pageSize: 5,
    currentPage: 1,
  },

  rows: participantRows,
};

// Storybook configuration
const meta = {
  title: "Components/Molecules/DataGrid",
  component: DataGrid,
  tags: ["autodocs"],

  parameters: {
    layout: "fullscreen",
  },

  args: {
    config: gridConfig,
  },
} satisfies Meta<typeof DataGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

// Default DataGrid
export const Default: Story = {};

// Attendance sorted descending
export const AttendanceDescending: Story = {
  args: {
    config: {
      ...gridConfig,
      sorting: {
        field: "attendance",
        direction: "desc",
      },
    },
  },
};

// Show 10 rows per page
export const TenRowsPerPage: Story = {
  args: {
    config: {
      ...gridConfig,
      pagination: {
        pageSize: 10,
        currentPage: 1,
      },
    },
  },
};

// Start on page 2
export const SecondPage: Story = {
  args: {
    config: {
      ...gridConfig,
      pagination: {
        pageSize: 5,
        currentPage: 2,
      },
    },
  },
};

// Empty DataGrid
export const EmptyGrid: Story = {
  args: {
    config: {
      ...gridConfig,
      rows: [],
    },
  },
};
