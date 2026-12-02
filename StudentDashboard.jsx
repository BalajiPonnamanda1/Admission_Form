
import { Link } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  return (
    <main className="student-main">
      <header className="student-header">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome to your admission portal.</p>
        </div>

        <div className="student-avatar">S</div>
      </header>

      <section className="student-welcome">
        <div>
          <h2>Welcome Back! 👋</h2>
          <p>
            Manage your admission application and track your progress
            from one place.
          </p>
        </div>
      </section>

      <h2 className="student-section-title">Quick Access</h2>

      <section className="student-cards">
        <Link to="/student/apply" className="student-card">
          <div className="student-card-icon">📝</div>
          <h3>Apply for Admission</h3>
          <p>Submit your admission application.</p>
          <span>Get Started →</span>
        </Link>

        <Link to="/student/admission" className="student-card">
          <div className="student-card-icon">📋</div>
          <h3>My Admission</h3>
          <p>Check your application status.</p>
          <span>View Details →</span>
        </Link>

        <Link to="/student/profile" className="student-card">
          <div className="student-card-icon">👤</div>
          <h3>My Profile</h3>
          <p>View your personal information.</p>
          <span>View Profile →</span>
        </Link>
      </section>
    </main>
  );
}

export default StudentDashboard;
