
import { useAuth } from "../hooks/useAuth";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Account Settings</h1>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">
          Account Information
        </h2>

        <p className="mb-2 text-slate-600">
          Name: {user?.full_name || "Not available"}
        </p>

        <p className="text-slate-600">
          Email: {user?.email || "Not available"}
        </p>
      </div>
    </div>
  );
}
