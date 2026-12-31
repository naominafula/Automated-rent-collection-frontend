
import { UserRound, Phone, Mail, House as HouseIcon, Layers } from "lucide-react";
import StatusBadge from "../common/StatusBadge";
import Button from "../common/Button";

export default function TenantCard({ tenant, house, onVacate, onDelete }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-full bg-emerald-100 p-3">
          <UserRound className="text-emerald-700" />
        </div>

        <div>
          <h2 className="font-bold">{tenant.full_name}</h2>
          <StatusBadge status={tenant.is_active ? "active" : "inactive"} />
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

      {(tenant.is_active || onDelete) && (
        <div className="mt-5 flex justify-end border-t border-slate-100 pt-4">
          <div className="flex flex-wrap justify-end gap-2">
            {tenant.is_active && (
              <Button variant="secondary" onClick={() => onVacate(tenant)}>
                Mark as Vacated
              </Button>
            )}
            {onDelete && (
              <Button variant="danger" onClick={() => onDelete(tenant)}>
                Delete Tenant
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
