import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function AdminDoctors() {
  const [form,setForm] = useState({name:"",email:"",specialty:"",temporaryPassword:""});
  const [doctors,setDoctors] = useState([]); const [error,setError] = useState("");
  const [created,setCreated] = useState(null); const [busy,setBusy] = useState(false);
  async function load() { try { const data = await api("/doctors"); setDoctors(data.doctors); } catch(err) { setError(err.message); } }
  useEffect(()=>{load();},[]);
  async function submit(e) {
    e.preventDefault(); setError(""); setCreated(null); setBusy(true);
    try {
      const data = await api("/doctors",{method:"POST",body:JSON.stringify(form)});
      setCreated(data); setForm({name:"",email:"",specialty:"",temporaryPassword:""}); await load();
    } catch(err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <div className="admin-page">
    <div className="page-heading"><p className="eyebrow">ADMIN PANEL</p><h1>Doctor management</h1><p className="muted">Create a doctor account and issue a one-time temporary password.</p></div>
    <div className="admin-grid">
      <section className="panel">
        <h2>Create doctor</h2>
        {error && <div className="alert error">{error}</div>}
        {created && <div className="alert success">
          <strong>Doctor account created.</strong>
          <p>{created.doctor.name} · {created.doctor.email}</p>
          <p>Temporary password: <code>{created.temporaryPassword}</code></p>
          <small>Copy it now and share it securely. It is not shown again in the doctor list.</small>
        </div>}
        <form onSubmit={submit}>
          <label>Doctor name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></label>
          <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></label>
          <label>Specialty<input required placeholder="e.g. Cardiology" value={form.specialty} onChange={e=>setForm({...form,specialty:e.target.value})} /></label>
          <label>Temporary password <span className="muted">(optional)</span><input minLength="8" value={form.temporaryPassword} onChange={e=>setForm({...form,temporaryPassword:e.target.value})} placeholder="Leave blank to generate one" /></label>
          <button className="button full" disabled={busy}>{busy ? "Creating…" : "Create doctor account"}</button>
        </form>
      </section>
      <section className="panel">
        <div className="list-heading"><h2>Registered doctors</h2><button className="button small ghost" onClick={load}>Refresh</button></div>
        {doctors.length === 0 ? <p className="muted">No doctor accounts yet.</p> : <div className="doctor-list">
          {doctors.map(d=><article className="doctor-row" key={d._id}>
            <div className="avatar">{d.name?.charAt(0)?.toUpperCase()}</div>
            <div><strong>{d.name}</strong><p>{d.email}</p><small>{d.specialty}</small></div>
            <span className={`status ${d.mustChangePassword ? "pending" : "active"}`}>{d.mustChangePassword ? "Password pending" : "Active"}</span>
          </article>)}
        </div>}
      </section>
    </div>
  </div>;
}
