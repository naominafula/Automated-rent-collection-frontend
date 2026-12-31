
import { useState } from "react";
import Button from "../components/common/Button";

export default function MpesaSettings() {
  const [settings, setSettings] = useState({
    shortcode: "",
    environment: "sandbox",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Connect these settings to your secure backend configuration.");
  };

  return (
    <div className="max-w-2xl">
      <h1 className="mb-2 text-2xl font-bold">M-Pesa Settings</h1>

      <p className="mb-6 text-slate-500">
        Configure your payment integration.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border bg-white p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-medium">
            Business Shortcode
          </label>
          <input
            value={settings.shortcode}
            onChange={(e) =>
              setSettings({ ...settings, shortcode: e.target.value })
            }
            className="w-full rounded-lg border p-3"
            placeholder="Enter shortcode"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Environment
          </label>
          <select
            value={settings.environment}
            onChange={(e) =>
              setSettings({ ...settings, environment: e.target.value })
            }
            className="w-full rounded-lg border p-3"
          >
            <option value="sandbox">Sandbox</option>
            <option value="production">Production</option>
          </select>
        </div>

        <Button type="submit">Save Settings</Button>
      </form>
    </div>
  );
}
