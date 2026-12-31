
import StatusBadge from "../common/StatusBadge";

export default function RecentPayments({ payments = [] }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <h2 className="mb-4 text-lg font-bold">Recent Payments</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3">Tenant</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Method</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-t">
                <td className="p-3">{payment.tenant_name || payment.tenant_id}</td>
                <td className="p-3">
                  KES {Number(payment.amount || 0).toLocaleString()}
                </td>
                <td className="p-3">{payment.payment_method}</td>
                <td className="p-3">
                  <StatusBadge status={payment.status} />
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td colSpan="4" className="p-5 text-center text-slate-400">
                  No payments recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
