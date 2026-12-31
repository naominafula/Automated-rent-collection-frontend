
import { useEffect, useState } from "react";
import tenantService from "../services/tenantService";
import houseService from "../services/houseService";
import TenantCard from "../components/tenants/TenantCard";
import TenantForm from "../components/tenants/TenantForm";
import Modal from "../components/common/Modal";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

export default function Tenants() {
  const [tenants, setTenants] = useState([]);
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const [tenantToVacate, setTenantToVacate] = useState(null);
  const [vacating, setVacating] = useState(false);
  const [tenantToDelete, setTenantToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    try {
      const [tenantData, houseData] = await Promise.all([
        tenantService.getAll(),
        houseService.getAll(),
      ]);

      setTenants(Array.isArray(tenantData) ? tenantData : []);
      setHouses(Array.isArray(houseData) ? houseData : []);
    } catch (err) {
      setError("Could not load tenants and houses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addTenant = async (data) => {
    try {
      await tenantService.create(data);
      setIsOpen(false);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not register tenant.");
    }
  };

  const confirmVacate = async () => {
    if (!tenantToVacate) return;
    setVacating(true);
    setError("");
    try {
      await tenantService.deactivate(tenantToVacate.id);
      setTenantToVacate(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not mark tenant as vacated.");
    } finally {
      setVacating(false);
    }
  };

  const confirmDelete = async () => {
    if (!tenantToDelete) return;
    setDeleting(true);
    setError("");
    try {
      await tenantService.delete(tenantToDelete.id);
      setTenantToDelete(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not delete tenant.");
      setTenantToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tenants</h1>
          <p className="mt-2 text-slate-500">
            Register and manage your tenants.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>
          + Add Tenant
        </Button>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
          {error}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tenants.map((tenant) => (
          <TenantCard
            key={tenant.id}
            tenant={tenant}
            house={houses.find((house) => house.id === tenant.house_id)}
            onVacate={setTenantToVacate}
            onDelete={setTenantToDelete}
          />
        ))}
      </div>

      {tenants.length === 0 && (
        <p className="rounded-xl bg-white p-8 text-center text-slate-500">
          No tenants registered yet.
        </p>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Register New Tenant"
      >
        <TenantForm
          houses={houses}
          onSubmit={addTenant}
          onCancel={() => setIsOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={Boolean(tenantToVacate)}
        onClose={() => setTenantToVacate(null)}
        title="Mark Tenant as Vacated"
      >
        <p className="mb-6 text-slate-600">
          Mark <strong>{tenantToVacate?.full_name}</strong> as vacated? Their tenant record and payment history will be kept, and their house will become available for a new tenant.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setTenantToVacate(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmVacate} disabled={vacating}>
            {vacating ? "Saving…" : "Confirm Vacated"}
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(tenantToDelete)}
        onClose={() => setTenantToDelete(null)}
        title="Permanently Delete Tenant"
      >
        <p className="mb-6 text-slate-600">
          Permanently delete <strong>{tenantToDelete?.full_name}</strong>? This cannot be undone. Tenants with payment, invoice, or utility history cannot be deleted; mark them as vacated instead to preserve their records.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setTenantToDelete(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
            {deleting ? "Deleting…" : "Delete Permanently"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
