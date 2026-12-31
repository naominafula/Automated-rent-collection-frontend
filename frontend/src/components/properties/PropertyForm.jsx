
import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

export default function PropertyForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    property_name: "",
    location: "",
  });

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Property Name"
        value={form.property_name}
        onChange={(e) => update("property_name", e.target.value)}
        placeholder="Enter property name"
        required
      />

      <Input
        label="Location"
        value={form.location}
        onChange={(e) => update("location", e.target.value)}
        placeholder="Enter property location"
        required
      />

      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>

        <Button type="submit">Save Property</Button>
      </div>
    </form>
  );
}
