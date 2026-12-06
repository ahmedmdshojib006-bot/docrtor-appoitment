import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return <div className="dashboard">
    <div className="welcome">
      <p className="eyebrow">YOUR WORKSPACE</p><h1>Hello, {user?.name}</h1>
      <p className="muted">You are signed in as <strong>{user?.role}</strong>.</p>
    </div>
    <div className="stat-grid">
      <article className="stat"><span className="stat-icon">✓</span><h3>Authenticated</h3><p>Your session is active.</p></article>
      <article className="stat"><span className="stat-icon">⌂</span><h3>{user?.role === "doctor" ? user.specialty : "Clinic account"}</h3><p>Role-based access is enabled.</p></article>
    </div>
    {user?.role === "admin" && <article className="panel"><h2>Admin actions</h2><p>Create doctor accounts and provide each doctor with a temporary password.</p><Link className="button" to="/admin/doctors">Manage doctors</Link></article>}
    {user?.role === "patient" && <article className="panel"><h2>Patient account</h2><p>Your registration and login are complete. Appointment booking is handled by the other project features.</p></article>}
    {user?.role === "doctor" && <article className="panel"><h2>Doctor account</h2><p>Your temporary password has been updated. You can now access the doctor area.</p></article>}
  </div>;
}
