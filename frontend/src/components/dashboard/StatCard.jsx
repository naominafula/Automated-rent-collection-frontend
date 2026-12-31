export default function StatCard({ title, value, icon: Icon }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
        </div>
        {Icon && (
          <span className="rounded-lg bg-emerald-50 p-3 text-emerald-700">
            <Icon aria-hidden="true" size={22} />
          </span>
        )}
      </div>
    </article>
  );
}
