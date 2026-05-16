import { PostStatus } from "../types/api";

export const STATUS_LABELS: Record<number, string> = {
  [PostStatus.Pending]: "În așteptare",
  [PostStatus.UnderReview]: "În verificare",
  [PostStatus.InProgress]: "În progres",
  [PostStatus.Resolved]: "Finalizat",
  [PostStatus.Rejected]: "Respins",
};

export const STATUS_ICONS: Record<number, string> = {
  [PostStatus.Pending]: "⏳",
  [PostStatus.UnderReview]: "🔍",
  [PostStatus.InProgress]: "📊",
  [PostStatus.Resolved]: "✅",
  [PostStatus.Rejected]: "❌",
};

// The status-history endpoint returns the status as its enum name (a string).
export const STATUS_NAME_LABELS: Record<string, string> = {
  Pending: "În așteptare",
  UnderReview: "În verificare",
  InProgress: "În progres",
  Resolved: "Finalizat",
  Rejected: "Respins",
};

export const STATUS_OPTIONS: { value: number; label: string }[] = [
  { value: PostStatus.Pending, label: STATUS_LABELS[PostStatus.Pending] },
  { value: PostStatus.UnderReview, label: STATUS_LABELS[PostStatus.UnderReview] },
  { value: PostStatus.InProgress, label: STATUS_LABELS[PostStatus.InProgress] },
  { value: PostStatus.Resolved, label: STATUS_LABELS[PostStatus.Resolved] },
  { value: PostStatus.Rejected, label: STATUS_LABELS[PostStatus.Rejected] },
];

export function statusLabel(status: number): string {
  return STATUS_LABELS[status] ?? "Necunoscut";
}

export function statusIcon(status: number): string {
  return STATUS_ICONS[status] ?? "❓";
}

export function statusNameLabel(name: string): string {
  return STATUS_NAME_LABELS[name] ?? name;
}
