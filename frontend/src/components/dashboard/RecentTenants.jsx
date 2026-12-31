export default function RecentTenants({ tenants = [] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Recent Tenants</h2>
      {tenants.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No tenants to display.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {tenants.map((tenant) => (
            <li key={tenant.id} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-medium text-slate-800">{tenant.full_name}</p>
                <p className="text-sm text-slate-500">{tenant.phone_number || tenant.email}</p>
              </div>
              <span className="text-sm text-slate-500">
                {tenant.is_active ? "Active" : "Inactive"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
