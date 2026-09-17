import type { ItemStatus } from "@/lib/catalog";

const dotClass: Record<ItemStatus, string> = {
  live: "bg-emerald-500",
  "in-development": "bg-amber-500",
  prototype: "bg-sky-500",
  concept: "bg-zinc-500",
};

export default function StatusPill({
  status,
  label,
}: {
  status: ItemStatus;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass[status]}`} />
      {label}
    </span>
  );
}
