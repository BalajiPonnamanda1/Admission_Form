
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./ClassWiseStudents.css";

function ClassWiseStudents() {
  const [admissions, setAdmissions] = useState([]);
  const [error, setError] = useState("");
  const [selectedClass, setSelectedClass] = useState("ALL");

  const navigate = useNavigate();

  useEffect(() => {
    api.getAllAdmissions()
      .then((data) => setAdmissions(data))
      .catch((err) => setError(err.message));
  }, []);

  const assignedAdmissions = admissions.filter(
    (admission) =>
      admission.status === "APPROVED" &&
      admission.className &&
      admission.section
  );

  const classes = [
    ...new Set(assignedAdmissions.map((a) => a.className))
  ];

  const filteredAdmissions =
    selectedClass === "ALL"
      ? assignedAdmissions
      : assignedAdmissions.filter(
          (a) => a.className === selectedClass
        );

  const classSummary = Object.values(
    filteredAdmissions.reduce((summary, admission) => {
      const key = `${admission.className}-${admission.section}`;

      if (!summary[key]) {
        summary[key] = {
          className: admission.className,
          section: admission.section,
          total: 0
        };
      }

      summary[key].total++;

      return summary;
    }, {})
  );

  return (
    <div className="classwise-page">

      <header className="classwise-header">
        <div>
          <h1>Class-wise Students</h1>
          <p>View students according to their assigned classes.</p>
        </div>

        <button
          className="classwise-back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      {error && <p className="classwise-error">{error}</p>}

      <div className="classwise-filter-card">
        <div>
          <label htmlFor="class-filter">Select Class</label>
          <select
            id="class-filter"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="ALL">All Classes</option>

            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>

        <div className="classwise-total">
          <span>Total Students</span>
          <h2>{filteredAdmissions.length}</h2>
        </div>
      </div>

      <h2 className="classwise-section-title">Class Overview</h2>

      <div className="class-summary-grid">
        {classSummary.map((item) => (
          <div
            className="class-summary-card"
            key={`${item.className}-${item.section}`}
          >
            <div className="class-summary-icon">🎓</div>
            <h3>{item.className}</h3>
            <p>Section {item.section}</p>
            <strong>{item.total} Students</strong>
          </div>
        ))}

        {classSummary.length === 0 && (
          <p className="classwise-empty">
            No class information available.
          </p>
        )}
      </div>

      <div className="classwise-table-card">
        <h2>Student Records</h2>

        <div className="classwise-table-wrapper">
          <table className="classwise-table">
            <thead>
              <tr>
                <th>Admission Number</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Class</th>
                <th>Section</th>
              </tr>
            </thead>

            <tbody>
              {filteredAdmissions.map((admission) => (
                <tr key={admission.id}>
                  <td>{admission.admissionNumber}</td>
                  <td className="classwise-student-name">
                    {admission.student?.name}
                  </td>
                  <td>{admission.student?.email}</td>
                  <td>{admission.className}</td>
                  <td>
                    <span className="section-badge">
                      {admission.section}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredAdmissions.length === 0 && (
                <tr>
                  <td colSpan="5" className="classwise-empty">
                    No students assigned to this class yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default ClassWiseStudents;
