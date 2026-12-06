import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import Dashboard from "./pages/Dashboard";
import AdminDoctors from "./pages/AdminDoctors";

function HomeRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading…</p>;
  return <Navigate to={!user ? "/login" : user.mustChangePassword ? "/change-password" : "/dashboard"} replace />;
}

export default function App() {
  const { user } = useAuth();
  return <Layout><Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={user ? <HomeRedirect /> : <Login />} />
    <Route path="/register" element={user ? <HomeRedirect /> : <Register />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/change-password" element={<ChangePassword />} />
    </Route>
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<Dashboard />} />
    </Route>
    <Route element={<ProtectedRoute roles={["admin"]} />}>
      <Route path="/admin/doctors" element={<AdminDoctors />} />
    </Route>
    <Route path="*" element={<HomeRedirect />} />
  </Routes></Layout>;
}
