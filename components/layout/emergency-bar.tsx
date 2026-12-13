import { emergencyNumber } from "@/lib/data/contact";

/** AGENTS.md: an emergency notice in an obvious place, on every page. */
export function EmergencyBar() {
  return (
    <div className="on-dark relative z-50 bg-ink py-2 text-xs text-on-dark-muted">
      <p className="wrap">
        In a life-threatening emergency, call{" "}
        <a href={`tel:${emergencyNumber}`} className="font-semibold text-white underline underline-offset-2">
          {emergencyNumber}
        </a>{" "}
        for an ambulance.
      </p>
    </div>
  );
}
