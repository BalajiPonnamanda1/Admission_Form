
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "../styles/DashboardLayout.css";

function StudentLayout() {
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
        <h2>Student Portal</h2>

        <nav>
          <NavLink to="/student/dashboard">Dashboard</NavLink>
          <NavLink to="/student/apply">Apply Admission</NavLink>
          <NavLink to="/student/admission">My Admission</NavLink>
          <NavLink to="/student/profile">My Profile</NavLink>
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

export default StudentLayout;
