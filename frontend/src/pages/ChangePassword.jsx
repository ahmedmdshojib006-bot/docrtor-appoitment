import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ChangePassword() {
  const { user, changePassword, logout } = useAuth(); const navigate = useNavigate();
  const [currentPassword,setCurrent] = useState(""); const [newPassword,setNew] = useState("");
  const [confirm,setConfirm] = useState(""); const [error,setError] = useState(""); const [done,setDone] = useState("");
  async function submit(e) {
    e.preventDefault(); setError(""); setDone("");
    if (newPassword !== confirm) return setError("New passwords do not match.");
    try { const data = await changePassword(currentPassword,newPassword); setDone(data.message); setTimeout(()=>navigate("/dashboard"),700); }
    catch(err) { setError(err.message); }
  }
  if (!user) return null;
  return <section className="auth-card">
    <p className="eyebrow">ACCOUNT SECURITY</p><h1>Change your password</h1>
    <div className="alert warning">Your account has a temporary password. You must change it before opening any other page.</div>
    {error && <div className="alert error">{error}</div>}{done && <div className="alert success">{done}</div>}
    <form onSubmit={submit}>
      <label>Temporary/current password<input type="password" required value={currentPassword} onChange={e=>setCurrent(e.target.value)} /></label>
      <label>New password<input type="password" minLength="8" required value={newPassword} onChange={e=>setNew(e.target.value)} /></label>
      <label>Confirm new password<input type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)} /></label>
      <button className="button full">Update password</button>
    </form>
    <button className="button ghost full signout" onClick={()=>{logout();navigate("/login");}}>Logout</button>
  </section>;
}
