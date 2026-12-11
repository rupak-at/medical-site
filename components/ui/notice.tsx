import { Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

const tones = {
  info: { box: "border-info bg-info-bg", icon: "text-info", Icon: Info },
  warning: { box: "border-warning bg-warning-bg", icon: "text-warning", Icon: TriangleAlert },
} as const;

/** A calm, bordered message box. Not a live region: use role="status" separately for updates. */
export function Notice({
  title,
  children,
  tone = "info",
  className = "",
}: {
  title: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  const { box, icon, Icon } = tones[tone];
  return (
    <div className={`flex gap-3 rounded-card border-l-4 p-4 sm:p-5 ${box} ${className}`.trim()}>
      <Icon aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${icon}`} />
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <div className="mt-1 text-ink">{children}</div>
      </div>
    </div>
  );
}
