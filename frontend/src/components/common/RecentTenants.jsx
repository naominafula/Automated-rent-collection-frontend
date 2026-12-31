
export default function RecentTenants({ tenants = [] }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <h2 className="mb-4 text-lg font-bold">Recent Tenants</h2>

      {tenants.slice(0, 5).map((tenant) => (
        <div key={tenant.id} className="flex justify-between border-b py-3">
          <div>
            <p className="font-medium">{tenant.full_name}</p>
            <p className="text-sm text-slate-500">{tenant.phone_number}</p>
          </div>
          <span className="text-sm text-emerald-600">
            {tenant.status || "Registered"}
          </span>
        </div>
      ))}

      {tenants.length === 0 && (
        <p className="text-sm text-slate-400">No tenants registered yet.</p>
      )}
    </div>
  );
}
