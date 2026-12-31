
import { UserRound, Phone, Mail, House as HouseIcon, Layers } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function TenantCard({ tenant, house }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-full bg-emerald-100 p-3">
          <UserRound className="text-emerald-700" />
        </div>

        <div>
          <h2 className="font-bold">{tenant.full_name}</h2>
          <StatusBadge status={tenant.status || "active"} />
        </div>
      </div>

      <p className="mb-2 flex items-center gap-2 text-sm text-slate-500">
        <Phone size={16} />
        {tenant.phone_number}
      </p>

      <p className="flex items-center gap-2 text-sm text-slate-500">
        <Mail size={16} />
        {tenant.email || "No email provided"}
      </p>

      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <HouseIcon size={16} />
        House {house?.house_number || "Not assigned"}
      </p>

      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <Layers size={16} />
        {house?.floor || "Floor not specified"}
      </p>
    </div>
  );
}
