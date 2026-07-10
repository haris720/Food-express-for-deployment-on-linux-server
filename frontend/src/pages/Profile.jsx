import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      await updateProfile(form);
      setMessage("Profile updated successfully.");
    } catch {
      setMessage("Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="brand-logo large">👤</span>
          <h1>My Profile</h1>
          <p>{user?.email}</p>
        </div>

        {message && <div className="alert alert-success">{message}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Full name</span>
            <input type="text" name="full_name" value={form.full_name} onChange={handleChange} />
          </label>

          <label className="field">
            <span>Phone</span>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} />
          </label>

          <label className="field">
            <span>Default delivery address</span>
            <textarea rows={3} name="address" value={form.address} onChange={handleChange} />
          </label>

          <button className="btn btn-primary btn-block" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
