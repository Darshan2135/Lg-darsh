import Chip from "@mui/material/Chip";

type Status = "Active" | "Pending" | "Rejected";

type StatusChipProps = {
  status: Status;
};

export default function StatusChip({ status }: StatusChipProps) {
  return <Chip label={status} size="small" className={`status-chip status-chip--${status}`} />;
}
