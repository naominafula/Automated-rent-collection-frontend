export default function RecentPayments({ payments = [] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Recent Payments</h2>
      {payments.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No payments to display.</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {payments.map((payment) => (
            <li key={payment.id ?? payment.mpesa_receipt} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="font-medium text-slate-800">
                  {payment.tenant_name || payment.phone_number || "Tenant"}
                </p>
                <p className="text-sm text-slate-500">
                  {payment.mpesa_receipt || payment.payment_method || "Payment"}
                </p>
              </div>
              <p className="font-semibold text-slate-900">
                KES {Number(payment.amount || 0).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
