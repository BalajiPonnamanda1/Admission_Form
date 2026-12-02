
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./MyAdmission.css";

function MyAdmission() {
  const [admission, setAdmission] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.getMyAdmission()
      .then((data) => setAdmission(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="my-admission-page">
        <p className="my-admission-error">{error}</p>
        <button
          className="my-admission-back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Dashboard
        </button>
      </div>
    );
  }

  if (!admission) {
    return (
      <div className="my-admission-page">
        <p className="my-admission-loading">Loading admission details...</p>
      </div>
    );
  }

  const statusClass = admission.status?.toLowerCase() || "pending";

  return (
    <div className="my-admission-page">
      <header className="my-admission-header">
        <div>
          <h1>My Admission</h1>
          <p>View your admission application and current status.</p>
        </div>

        <button
          className="my-admission-back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      <section className="my-admission-summary">
        <div>
          <span>Admission Number</span>
          <h2>{admission.admissionNumber || "Not assigned yet"}</h2>
        </div>

        <div className={`my-admission-status ${statusClass}`}>
          {admission.status || "Pending"}
        </div>
      </section>

      <div className="my-admission-details">
        <section className="my-admission-card">
          <h2>Personal Details</h2>
          <div className="my-admission-grid">
            <Detail label="Date of Birth" value={admission.dateOfBirth} />
            <Detail label="Gender" value={admission.gender} />
            <Detail label="Mobile" value={admission.mobileNumber} />
            <Detail label="Address" value={admission.address} />
          </div>
        </section>

        <section className="my-admission-card">
          <h2>Guardian Details</h2>
          <div className="my-admission-grid">
            <Detail label="Guardian Name" value={admission.guardianName} />
            <Detail label="Relationship" value={admission.relationship} />
            <Detail label="Guardian Mobile" value={admission.guardianMobile} />
          </div>
        </section>

        <section className="my-admission-card">
          <h2>Education Details</h2>
          <div className="my-admission-grid">
            <Detail
              label="Highest Qualification"
              value={admission.highestQualification}
            />
            <Detail label="Percentage" value={admission.percentage} />
          </div>
        </section>

        <section className="my-admission-card">
          <h2>Class Allocation</h2>
          <div className="my-admission-grid">
            <Detail
              label="Class"
              value={admission.className || "Not assigned yet"}
            />
            <Detail
              label="Section"
              value={admission.section || "Not assigned yet"}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="my-admission-detail">
      <span>{label}</span>
      <p>{value || "—"}</p>
    </div>
  );
}

export default MyAdmission;
