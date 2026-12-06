import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form,setForm] = useState({name:"",email:"",password:"",confirm:""});
  const [error,setError] = useState(""); const [success,setSuccess] = useState("");
  async function submit(e) {
    e.preventDefault(); setError(""); setSuccess("");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    try {
      await register({name:form.name,email:form.email,password:form.password});
      setSuccess("Account created. You can now sign in.");
      setTimeout(() => navigate("/login"), 900);
    } catch(err) { setError(err.message); }
  }
  return <section className="auth-card">
    <p className="eyebrow">PATIENT REGISTRATION</p><h1>Create your account</h1>
    <p className="muted">Register as a patient to use the clinic system.</p>
    {error && <div className="alert error">{error}</div>}{success && <div className="alert success">{success}</div>}
    <form onSubmit={submit}>
      <label>Full name<input required maxLength="80" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></label>
      <label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></label>
      <label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></label>
      <label>Confirm password<input type="password" required value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} /></label>
      <small className="muted">Use at least 8 characters. Your password is securely hashed before storage.</small>
      <button className="button full">Create patient account</button>
    </form>
    <p className="below">Already registered? <Link to="/login">Sign in</Link></p>
  </section>;
}
