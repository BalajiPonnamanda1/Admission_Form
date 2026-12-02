
import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./OfflineAdmission.css";

function OfflineAdmission() {
  const navigate = useNavigate();

  const initialForm = {
    name: "",
    email: "",
    password: "",
    mobileNumber: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    guardianName: "",
    relationship: "",
    guardianMobile: "",
    highestQualification: "",
    percentage: "",
  };

  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await api.createOfflineAdmission(form);
      alert("Offline admission created successfully!");
      setForm(initialForm);
    } catch (error) {
      alert(error.message || "Failed to create admission");
    }
  };

  return (
    <div className="offline-page">
      <div className="offline-header">
        <div>
          <h1>Offline Admission</h1>
          <p>Register a new student and create an admission record.</p>
        </div>

        <button
          type="button"
          className="offline-back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Dashboard
        </button>
      </div>

      <form className="offline-form" onSubmit={handleSubmit}>

        <section className="offline-section">
          <h2>Student Details</h2>
          <p>Enter the student's personal information.</p>

          <div className="offline-grid">
            <div className="offline-field">
              <label>Student Name</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Enter student name" required />
            </div>

            <div className="offline-field">
              <label>Email Address</label>
              <input name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="Enter email address" required />
            </div>

            <div className="offline-field">
              <label>Password</label>
              <input name="password" type="password" value={form.password}
                onChange={handleChange} placeholder="Create password" required />
            </div>

            <div className="offline-field">
              <label>Mobile Number</label>
              <input name="mobileNumber" type="tel" value={form.mobileNumber}
                onChange={handleChange} placeholder="Enter mobile number" required />
            </div>

            <div className="offline-field">
              <label>Date of Birth</label>
              <input name="dateOfBirth" type="date" value={form.dateOfBirth}
                onChange={handleChange} required />
            </div>

            <div className="offline-field">
              <label>Gender</label>
              <select name="gender" value={form.gender}
                onChange={handleChange} required>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="offline-field full-width">
              <label>Address</label>
              <textarea name="address" value={form.address}
                onChange={handleChange} placeholder="Enter student address"
                rows="3" required />
            </div>
          </div>
        </section>

        <section className="offline-section">
          <h2>Guardian Details</h2>
          <p>Enter the parent or guardian's information.</p>

          <div className="offline-grid">
            <div className="offline-field">
              <label>Guardian Name</label>
              <input name="guardianName" value={form.guardianName}
                onChange={handleChange} placeholder="Enter guardian name" required />
            </div>

            <div className="offline-field">
              <label>Relationship</label>
              <input name="relationship" value={form.relationship}
                onChange={handleChange} placeholder="Example: Father" required />
            </div>

            <div className="offline-field">
              <label>Guardian Mobile</label>
              <input name="guardianMobile" type="tel"
                value={form.guardianMobile} onChange={handleChange}
                placeholder="Enter guardian mobile" required />
            </div>
          </div>
        </section>

        <section className="offline-section">
          <h2>Education Details</h2>
          <p>Enter the student's previous education information.</p>

          <div className="offline-grid">
            <div className="offline-field">
              <label>Highest Qualification</label>
              <input name="highestQualification"
                value={form.highestQualification} onChange={handleChange}
                placeholder="Example: 10th / Intermediate" required />
            </div>

            <div className="offline-field">
              <label>Percentage</label>
              <input name="percentage" type="number" min="0" max="100"
                step="0.01" value={form.percentage} onChange={handleChange}
                placeholder="Enter percentage" required />
            </div>
          </div>
        </section>

        <div className="offline-form-actions">
          <button type="submit" className="offline-submit-btn">
            Create Admission
          </button>
        </div>

      </form>
    </div>
  );
}

export default OfflineAdmission;
