
import { useEffect, useState } from "react";
import {
  Building2, Users, Wallet, CreditCard
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import RecentPayments from "../components/dashboard/RecentPayments";
import RecentTenants from "../components/dashboard/RecentTenants";
import api from "../services/api";
import Loader from "../components/common/Loader";

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [p, t, pay] = await Promise.all([
          api.get("/properties/"),
          api.get("/tenants/"),
          api.get("/payments/"),
        ]);

        setProperties(Array.isArray(p.data) ? p.data : []);
        setTenants(Array.isArray(t.data) ? t.data : []);
        setPayments(Array.isArray(pay.data) ? pay.data : []);
      } catch (error) {
        console.error("Dashboard loading failed:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <Loader />;

  const collected = payments
    .filter((p) => String(p.status).toLowerCase() === "completed" ||
                   String(p.status).toLowerCase() === "paid")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const stats = [
    { title: "Total Properties", value: properties.length, icon: Building2 },
    { title: "Total Tenants", value: tenants.length, icon: Users },
    { title: "Rent Collected", value: `KES ${collected.toLocaleString()}`, icon: Wallet },
    { title: "Total Payments", value: payments.length, icon: CreditCard },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">
        Dashboard Overview
      </h1>

      <p className="mb-8 mt-2 text-slate-500">
        Welcome to your Rent Collection System.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <RecentPayments payments={payments.slice(0, 5)} />
        <RecentTenants tenants={tenants.slice(0, 5)} />
      </div>
    </div>
  );
}
