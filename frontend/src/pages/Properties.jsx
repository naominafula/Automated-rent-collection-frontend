
import { useEffect, useState } from "react";
import propertyService from "../services/propertyService";
import PropertyCard from "../components/properties/PropertyCard";
import PropertyForm from "../components/properties/PropertyForm";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");

  const loadProperties = async () => {
    try {
      const data = await propertyService.getAll();
      setProperties(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Could not load properties.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const addProperty = async (data) => {
    try {
      await propertyService.create(data);
      setIsOpen(false);
      await loadProperties();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not save property.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Properties</h1>
          <p className="mt-2 text-slate-500">
            Manage your rental buildings.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>
          + Add Property
        </Button>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {properties.length === 0 && (
        <p className="rounded-xl bg-white p-8 text-center text-slate-500">
          No properties found. Add your first property.
        </p>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Property"
      >
        <PropertyForm
          onSubmit={addProperty}
          onCancel={() => setIsOpen(false)}
        />
      </Modal>
    </div>
  );
}
