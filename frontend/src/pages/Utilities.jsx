
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Utilities() {
  const [utilities, setUtilities] = useState([]);

  useEffect(() => {
    api.get("/utilities/")
      .then((res) => setUtilities(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Utility Management</h1>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Tenant ID</th>
              <th className="p-4">Utility Type</th>
              <th className="p-4">Amount</th>
            </tr>
          </thead>
          <tbody>
            {utilities.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4">{item.tenant_id}</td>
                <td className="p-4">{item.utility_type}</td>
                <td className="p-4">KES {item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
