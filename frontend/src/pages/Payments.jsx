
import { useEffect, useState } from "react";
import paymentService from "../services/paymentService";
import StatusBadge from "../components/common/StatusBadge";
import Loader from "../components/common/Loader";

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    paymentService.getAll()
      .then((data) => setPayments(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Rent Payments</h1>
      <p className="mb-6 text-slate-500">
        View payment history and transaction records.
      </p>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Tenant ID</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Method</th>
              <th className="p-4">Receipt</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-t">
                <td className="p-4">{payment.tenant_id}</td>
                <td className="p-4">
                  KES {Number(payment.amount || 0).toLocaleString()}
                </td>
                <td className="p-4">{payment.payment_method}</td>
                <td className="p-4">{payment.mpesa_receipt || "—"}</td>
                <td className="p-4">{payment.transaction_date}</td>
                <td className="p-4">
                  <StatusBadge status={payment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
