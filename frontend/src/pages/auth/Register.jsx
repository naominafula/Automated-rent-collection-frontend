
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await authService.register(form);
      navigate("/login");
    } catch (err) {
      const detail = err.response?.data?.detail;
      const message = Array.isArray(detail)
        ? detail.map((item) => `${item.loc?.at(-1) || "Field"}: ${item.msg}`).join("; ")
        : detail;
      setError(
        message || err.message || "Registration failed. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="text-2xl font-bold">Create Account</h1>

        <p className="mb-6 mt-2 text-slate-500">
          Register your RentManager account.
        </p>

        {error && (
          <p className="mb-4 text-sm text-red-600">{error}</p>
        )}

        <input
          placeholder="Full Name"
          value={form.full_name}
          onChange={(e) =>
            setForm({ ...form, full_name: e.target.value })
          }
          className="mb-4 w-full rounded-lg border p-3"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="mb-4 w-full rounded-lg border p-3"
          autoComplete="email"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone_number}
          onChange={(e) =>
            setForm({ ...form, phone_number: e.target.value })
          }
          className="mb-4 w-full rounded-lg border p-3"
          autoComplete="tel"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          className="mb-5 w-full rounded-lg border p-3"
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-emerald-600 p-3 text-white"
        >
          {loading ? "Registering..." : "Create Account"}
        </button>

        <p className="mt-5 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
