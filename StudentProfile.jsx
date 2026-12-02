
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./StudentProfile.css";

function MyProfile() {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.getStudentProfile()
      .then((data) => setStudent(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="my-profile-page">
        <p className="my-profile-error">{error}</p>
        <button
          className="my-profile-back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Dashboard
        </button>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="my-profile-page">
        <p className="my-profile-loading">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="my-profile-page">
      <header className="my-profile-header">
        <div>
          <h1>My Profile</h1>
          <p>View your student account information.</p>
        </div>

        <button
          className="my-profile-back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      <section className="my-profile-card">
        <div className="my-profile-avatar">
          {student.name?.charAt(0)?.toUpperCase() || "S"}
        </div>

        <h2>{student.name}</h2>
        <p className="my-profile-email">{student.email}</p>

        <span className="my-profile-role">
          {student.role}
        </span>

        <div className="my-profile-info">
          <div className="my-profile-info-row">
            <span>Full Name</span>
            <strong>{student.name || "—"}</strong>
          </div>

          <div className="my-profile-info-row">
            <span>Email Address</span>
            <strong>{student.email || "—"}</strong>
          </div>

          <div className="my-profile-info-row">
            <span>Account Role</span>
            <strong>{student.role || "—"}</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MyProfile;
