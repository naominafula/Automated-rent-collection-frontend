const statusStyles = {
  paid: "bg-emerald-100 text-emerald-800",
  completed: "bg-emerald-100 text-emerald-800",
  active: "bg-emerald-100 text-emerald-800",
  unpaid: "bg-amber-100 text-amber-800",
  pending: "bg-amber-100 text-amber-800",
  overdue: "bg-red-100 text-red-800",
  failed: "bg-red-100 text-red-800",
  inactive: "bg-slate-100 text-slate-700",
};

export default function StatusBadge({ status = "unknown" }) {
  const label = String(status);
  const classes = statusStyles[label.toLowerCase()] || "bg-slate-100 text-slate-700";

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${classes}`}>
      {label}
    </span>
  );
}
