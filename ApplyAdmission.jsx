
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "./ApplyAdmission.css";

function ApplyAdmission() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    dateOfBirth: "",
    gender: "",
    mobileNumber: "",
    address: "",
    guardianName: "",
    relationship: "",
    guardianMobile: "",
    highestQualification: "",
    percentage: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await api.applyAdmission({
        ...formData,
        percentage: Number(formData.percentage)
      });

      setMessage("Admission application submitted successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-page">

      <header className="apply-header">
        <div>
          <h1>Apply for Admission</h1>
          <p>Complete the form below to submit your admission application.</p>
        </div>

        <button
          type="button"
          className="apply-back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      <form className="apply-form" onSubmit={handleSubmit}>

        <section className="apply-section">
          <h2>Personal Details</h2>
          <p>Provide your personal information.</p>

          <div className="apply-grid">
            <div className="apply-field">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="apply-field">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="apply-field">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter mobile number"
                required
              />
            </div>

            <div className="apply-field full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                rows="3"
                required
              />
            </div>
          </div>
        </section>

        <section className="apply-section">
          <h2>Guardian Details</h2>
          <p>Provide your parent or guardian information.</p>

          <div className="apply-grid">
            <div className="apply-field">
              <label>Guardian Name</label>
              <input
                name="guardianName"
                value={formData.guardianName}
                onChange={handleChange}
                placeholder="Enter guardian name"
                required
              />
            </div>

            <div className="apply-field">
              <label>Relationship</label>
              <input
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                placeholder="Example: Father"
                required
              />
            </div>

            <div className="apply-field">
              <label>Guardian Mobile</label>
              <input
                type="tel"
                name="guardianMobile"
                value={formData.guardianMobile}
                onChange={handleChange}
                placeholder="Enter guardian mobile"
                required
              />
            </div>
          </div>
        </section>

        <section className="apply-section">
          <h2>Education Details</h2>
          <p>Provide your previous education information.</p>

          <div className="apply-grid">
            <div className="apply-field">
              <label>Highest Qualification</label>
              <input
                name="highestQualification"
                value={formData.highestQualification}
                onChange={handleChange}
                placeholder="Example: 10th / Intermediate"
                required
              />
            </div>

            <div className="apply-field">
              <label>Percentage</label>
              <input
                type="number"
                name="percentage"
                min="0"
                max="100"
                step="0.01"
                value={formData.percentage}
                onChange={handleChange}
                placeholder="Enter percentage"
                required
              />
            </div>
          </div>
        </section>

        {message && (
          <p className="apply-success">{message}</p>
        )}

        {error && (
          <p className="apply-error">{error}</p>
        )}

        <div className="apply-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </div>

      </form>
    </div>
  );
}

export default ApplyAdmission;
