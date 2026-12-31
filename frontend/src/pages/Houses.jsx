
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import houseService from "../services/houseService";
import propertyService from "../services/propertyService";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";
import Loader from "../components/common/Loader";

export default function Houses() {
  const [houses, setHouses] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingHouse, setEditingHouse] = useState(null);
  const [editingFloor, setEditingFloor] = useState("");
  const [deletingHouse, setDeletingHouse] = useState(null);
  const [form, setForm] = useState({ property_id: "", house_number: "", floor: "", monthly_rent: "" });

  const loadData = async () => {
    try {
      const [houseData, propertyData] = await Promise.all([
        houseService.getAll(),
        propertyService.getAll(),
      ]);
      setHouses(Array.isArray(houseData) ? houseData : []);
      setProperties(Array.isArray(propertyData) ? propertyData : []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not load houses and properties.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const createHouse = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await houseService.create({
        ...form,
        property_id: Number(form.property_id),
        monthly_rent: Number(form.monthly_rent),
      });
      setForm({ property_id: "", house_number: "", floor: "", monthly_rent: "" });
      setIsOpen(false);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not create house.");
    } finally {
      setSaving(false);
    }
  };

  const saveFloor = async (event) => {
    event.preventDefault();
    if (!editingHouse) return;
    setSaving(true);
    setError("");
    try {
      await houseService.updateFloor(editingHouse.id, editingFloor);
      setEditingHouse(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not update house floor.");
    } finally {
      setSaving(false);
    }
  };

  const deleteHouse = async () => {
    if (!deletingHouse) return;
    setSaving(true);
    setError("");
    try {
      await houseService.delete(deletingHouse.id);
      setDeletingHouse(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not delete house.");
      setDeletingHouse(null);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Houses</h1>
          <p className="mt-2 text-slate-500">Add rental units to your properties.</p>
        </div>
        <Button onClick={() => setIsOpen(true)} disabled={properties.length === 0}>
          + Add House
        </Button>
      </div>

      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {properties.length === 0 && (
        <p className="mb-4 rounded-lg bg-amber-50 p-4 text-amber-900">
          Create a property before adding houses. <Link className="font-semibold underline" to="/properties">Go to Properties</Link>.
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">House Number</th>
              <th className="p-4">Floor</th>
              <th className="p-4">Monthly Rent</th>
              <th className="p-4">Occupancy</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {houses.map((house) => (
              <tr key={house.id} className="border-t">
                <td className="p-4">{house.house_number}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span>{house.floor || "Not specified"}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHouse(house);
                        setEditingFloor(house.floor === "Not specified" ? "" : house.floor || "");
                      }}
                      className="text-xs font-medium text-emerald-700 underline"
                    >
                      Edit
                    </button>
                  </div>
                </td>
                <td className="p-4">
                  KES {Number(house.monthly_rent || 0).toLocaleString()}
                </td>
                <td className="p-4">
                  <StatusBadge
                    status={house.is_occupied ? "active" : "vacant"}
                  />
                </td>
                <td className="p-4">
                  <button
                    type="button"
                    onClick={() => setDeletingHouse(house)}
                    disabled={house.is_occupied}
                    title={house.is_occupied ? "Occupied houses cannot be deleted" : "Delete house"}
                    className="font-medium text-red-600 underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {houses.length === 0 && (
              <tr><td className="p-4 text-slate-500" colSpan="5">No houses added yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Add House">
        <form onSubmit={createHouse} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Property
            <select
              value={form.property_id}
              onChange={(event) => setForm({ ...form, property_id: event.target.value })}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            >
              <option value="">Choose a property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>{property.property_name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            House number
            <input
              value={form.house_number}
              onChange={(event) => setForm({ ...form, house_number: event.target.value })}
              required
              maxLength={30}
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              placeholder="e.g. A-01"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Floor (e.g. Ground floor, First floor)
            <input
              value={form.floor}
              onChange={(event) => setForm({ ...form, floor: event.target.value })}
              maxLength={40}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              placeholder="e.g. Ground floor"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Monthly rent (KES)
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={form.monthly_rent}
              onChange={(event) => setForm({ ...form, monthly_rent: event.target.value })}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              placeholder="e.g. 15000"
            />
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save House"}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(editingHouse)}
        onClose={() => setEditingHouse(null)}
        title={`Set floor for ${editingHouse?.house_number || "house"}`}
      >
        <form onSubmit={saveFloor} className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Floor (e.g. Ground floor, First floor)
            <input
              value={editingFloor}
              onChange={(event) => setEditingFloor(event.target.value)}
              maxLength={40}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3"
              placeholder="e.g. Ground floor"
            />
          </label>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setEditingHouse(null)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save Floor"}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(deletingHouse)}
        onClose={() => setDeletingHouse(null)}
        title="Delete House"
      >
        <p className="mb-6 text-slate-600">
          Delete house <strong>{deletingHouse?.house_number}</strong>? This cannot be undone.
          Houses with tenant records cannot be deleted.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setDeletingHouse(null)}>Cancel</Button>
          <Button variant="danger" onClick={deleteHouse} disabled={saving}>
            {saving ? "Deleting…" : "Delete House"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
