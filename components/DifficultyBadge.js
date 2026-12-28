// components/DifficultyBadge.js
// Reusable Easy / Medium / Hard difficulty pill.

import StatusBadge from "@/components/StatusBadge";

const TONES = { Easy: "emerald", Medium: "amber", Hard: "rose" };

export default function DifficultyBadge({ level }) {
  if (!level) return null;
  return <StatusBadge label={level} tone={TONES[level] || "slate"} />;
}
