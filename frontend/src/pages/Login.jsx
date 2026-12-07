import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const data = await login(form.email, form.password);
      navigate(data.user.mustChangePassword ? "/change-password" : "/dashboard");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-card">
    <p className="eyebrow">WELCOME BACK</p><h1>Sign in to your account</h1>
    <p className="muted">Access your clinic account securely.</p>
    {error && <div className="alert error">{error}</div>}
    <form onSubmit={submit}>
      <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>
      <label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Enter password" /></label>
      <button className="button full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
    <p className="below">New patient? <Link to="/register">Create an account</Link></p>
  </section>;
}
