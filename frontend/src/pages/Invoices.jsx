
import { useEffect, useState } from "react";
import invoiceService from "../services/invoiceService";
import StatusBadge from "../components/common/StatusBadge";
import Loader from "../components/common/Loader";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    invoiceService.getAll()
      .then((data) => setInvoices(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Rent Invoices</h1>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Invoice Number</th>
              <th className="p-4">Tenant ID</th>
              <th className="p-4">Total</th>
              <th className="p-4">Balance</th>
              <th className="p-4">Due Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t">
                <td className="p-4">{invoice.invoice_number}</td>
                <td className="p-4">{invoice.tenant_id}</td>
                <td className="p-4">KES {invoice.total_amount}</td>
                <td className="p-4">KES {invoice.balance}</td>
                <td className="p-4">{invoice.due_date}</td>
                <td className="p-4">
                  <StatusBadge status={invoice.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
