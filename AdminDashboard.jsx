import { Link, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("authEmail");
    sessionStorage.removeItem("authPassword");
    sessionStorage.removeItem("role");

    navigate("/", { replace: true });
  };

  return (
    <main className="admin-main">
      <header className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to your management panel.</p>
        </div>

        <div className="admin-avatar">A</div>
      </header>

      <section className="admin-welcome">
        <h2>Welcome, Administrator! 👋</h2>
        <p>
          Manage student admissions, student records and class
          allocations from one place.
        </p>
      </section>

      <h2 className="admin-section-title">Management Overview</h2>

      <section className="admin-cards">
        <Link to="/admin/admissions" className="admin-card">
          <div className="admin-card-icon">📋</div>
          <h3>All Admissions</h3>
          <p>Review, approve and reject admission applications.</p>
          <span>View Admissions →</span>
        </Link>

        <Link to="/admin/students" className="admin-card">
          <div className="admin-card-icon">🎓</div>
          <h3>Manage Students</h3>
          <p>View and manage registered student records.</p>
          <span>Manage Students →</span>
        </Link>

        <Link to="/admin/offline-admission" className="admin-card">
          <div className="admin-card-icon">📝</div>
          <h3>Offline Admission</h3>
          <p>Create admission applications manually.</p>
          <span>Create Admission →</span>
        </Link>

        <Link to="/admin/class-wise-students" className="admin-card">
          <div className="admin-card-icon">🏫</div>
          <h3>Class-wise Students</h3>
          <p>View students according to their assigned classes.</p>
          <span>View Classes →</span>
        </Link>
      </section>

      {/* <button className="admin-logout" onClick={handleLogout}>
        Logout
      </button> */}
    </main>
  );
}

export default AdminDashboard;