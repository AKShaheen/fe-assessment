export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(value: string | null) {
  if (!value) return "-";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatTime(value: string | null) {
  if (!value) return "-";
  return new Date(value).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function statusVariant(status: string): "default" | "destructive" | "secondary" | "ghost" {
  if (status === "active") return "default";
  if (status === "inactive") return "destructive";
  if (status === "graduated") return "secondary";
  return "ghost";
}

export function attendanceRecordStatusVariant(clockOut: string | null): "default" | "warning" {
  return clockOut ? "default" : "warning";
}
