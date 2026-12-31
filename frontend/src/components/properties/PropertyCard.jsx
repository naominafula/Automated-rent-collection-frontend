
import { Building2, MapPin } from "lucide-react";

export default function PropertyCard({ property }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <Building2 size={28} className="text-emerald-600" />
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
          Property
        </span>
      </div>

      <h2 className="text-lg font-bold">
        {property.property_name}
      </h2>

      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
        <MapPin size={16} />
        {property.location}
      </p>
    </div>
  );
}
