import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "../styles/DashboardLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("authEmail");
    sessionStorage.removeItem("authPassword");
    sessionStorage.removeItem("role");

    navigate("/", { replace: true });
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2>Admin Portal</h2>

        <nav>
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/admissions">All Admissions</NavLink>
          <NavLink to="/admin/students">Manage Students</NavLink>
          <NavLink to="/admin/offline-admission">Offline Admission</NavLink>
          <NavLink to="/admin/class-wise-students">
            Class-wise Students
          </NavLink>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;