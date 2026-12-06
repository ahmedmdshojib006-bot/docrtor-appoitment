import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <div className="shell">
    <header className="topbar">
      <Link className="brand" to="/">CarePoint <span>Clinic</span></Link>
      <nav>
        {user ? <>
          <Link to="/dashboard">Dashboard</Link>
          {user.role === "admin" && <Link to="/admin/doctors">Doctors</Link>}
          <span className="user-chip">{user.name} · {user.role}</span>
          <button className="button small ghost" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
        </> : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
      </nav>
    </header>
    <main className="main">{children}</main>
    <footer>Clinic Appointment Booking · Lab Final · Member 1 (F1 + F2)</footer>
  </div>;
}
