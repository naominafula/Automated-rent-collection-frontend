
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Reports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.get("/reports/")
      .then((res) => setReport(res.data))
      .catch((err) => console.error("Report loading failed:", err));
  }, []);

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Reports</h1>
      <p className="mb-6 text-slate-500">
        Review your rental business performance.
      </p>

      <div className="rounded-xl border bg-white p-6">
        {report ? (
          <pre className="overflow-x-auto text-sm">
            {JSON.stringify(report, null, 2)}
          </pre>
        ) : (
          <p className="text-slate-500">
            Report information will appear here when available.
          </p>
        )}
      </div>
    </div>
  );
}
