import type { LucideIcon } from "lucide-react";

type ComingSoonButtonProps = {
  label: string;
  icon: LucideIcon;
  className?: string;
};

/**
 * An icon button for a feature that isn't built yet (search, account,
 * favorites). It shows where the feature will live, but does nothing.
 * Screen readers hear "coming soon", and hovering shows it as a tooltip.
 */
export function ComingSoonButton({
  label,
  icon: Icon,
  className = "",
}: ComingSoonButtonProps) {
  return (
    <button
      type="button"
      aria-disabled="true"
      title={`${label}: coming soon`}
      className={`icon-btn cursor-default ${className}`}
    >
      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      <span className="sr-only">{`${label} (coming soon)`}</span>
    </button>
  );
}
