"use client";

interface LiveBadgeProps {
  label?: string;
  size?: "md" | "lg";
}

export function LiveBadge({ label = "EN VIVO", size = "md" }: LiveBadgeProps) {
  const isLg = size === "lg";
  return (
    <span
      role="status"
      className={`shrink-0 inline-flex items-center rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label ${
        isLg ? "gap-gutter-sm px-gutter-md py-gutter-xs text-label-lg" : "gap-gutter-xs px-gutter-sm py-gutter-xs text-label-md"
      }`}
    >
      <span
        className={`live-dot rounded-full bg-dark-on-secondary-container ${isLg ? "w-2.5 h-2.5" : "w-2 h-2"}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
