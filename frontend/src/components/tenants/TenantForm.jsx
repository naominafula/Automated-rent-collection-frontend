
import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { Link } from "react-router-dom";

export default function TenantForm({
  onSubmit,
  onCancel,
  houses = [],
}) {
  const vacantHouses = houses.filter((house) => !house.is_occupied);
  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    email: "",
    house_number: "",
  });
  const [houseError, setHouseError] = useState("");

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const matches = vacantHouses.filter(
      (house) => house.house_number.trim().toLowerCase() === form.house_number.trim().toLowerCase(),
    );

    if (matches.length !== 1) {
      setHouseError(
        matches.length > 1
          ? "More than one vacant house has that number. Please contact your administrator."
          : "Enter the number of an existing vacant house.",
      );
      return;
    }

    setHouseError("");
    onSubmit({
      full_name: form.full_name,
      phone_number: form.phone_number,
      email: form.email || null,
      house_id: matches[0].id,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Full Name"
        value={form.full_name}
        onChange={(e) => update("full_name", e.target.value)}
        placeholder="Tenant full name"
        required
      />

      <Input
        label="Phone Number"
        value={form.phone_number}
        onChange={(e) => update("phone_number", e.target.value)}
        placeholder="07XXXXXXXX"
        required
      />

      <Input
        label="Email Address"
        type="email"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        placeholder="Tenant email"
      />

      <div className="mb-4">
        <label htmlFor="tenant-house-number" className="mb-2 block text-sm font-medium">
          House Number
        </label>
        <input
          id="tenant-house-number"
          type="text"
          value={form.house_number}
          onChange={(e) => {
            update("house_number", e.target.value);
            setHouseError("");
          }}
          required
          disabled={vacantHouses.length === 0}
          placeholder="Type an existing vacant house number"
          aria-invalid={Boolean(houseError)}
          aria-describedby="tenant-house-help tenant-house-error"
          className="w-full rounded-lg border border-slate-300 p-3 disabled:bg-slate-100"
        />
        <p id="tenant-house-help" className="mt-2 text-sm text-slate-500">
          {vacantHouses.length > 0
            ? `Available: ${vacantHouses.map((house) => `${house.house_number} — ${house.floor || "Floor not specified"} (KES ${Number(house.monthly_rent || 0).toLocaleString()})`).join(", ")}`
            : "There are currently no vacant houses."}
        </p>
        {houseError && (
          <p id="tenant-house-error" role="alert" className="mt-2 text-sm text-red-600">
            {houseError}
          </p>
        )}
        {vacantHouses.length === 0 && (
          <p className="mt-2 text-sm text-amber-700">
            No vacant houses available. <Link className="font-semibold underline" to="/houses">Add a house</Link> first.
          </p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>

        <Button type="submit" disabled={vacantHouses.length === 0}>Register Tenant</Button>
      </div>
    </form>
  );
}
