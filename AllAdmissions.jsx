
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./AllAdmissions.css";

function AllAdmissions() {
  const [admissions, setAdmissions] = useState([]);
  const [error, setError] = useState("");
  const [assignments, setAssignments] = useState({});
  const navigate = useNavigate();

  const loadAdmissions = () => {
    api.getAllAdmissions()
      .then((data) => setAdmissions(data))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadAdmissions();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await api.updateAdmissionStatus(id, status);
      setError("");
      loadAdmissions();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAssignmentChange = (id, field, value) => {
    setAssignments((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const handleAssign = async (id) => {
    const data = assignments[id];

    if (!data?.className || !data?.section) {
      setError("Please enter class and section");
      return;
    }

    try {
      await api.assignClass(id, data.className, data.section);
      setError("");
      loadAdmissions();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admissions-page">

      <header className="admissions-header">
        <div>
          <h1>All Admissions</h1>
          <p>Review and manage student applications.</p>
        </div>

        <button
          className="admissions-back"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      {error && <p className="admissions-error">{error}</p>}

      <div className="admissions-table-container">
        <table className="admissions-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Qualification</th>
              <th>Status</th>
              <th>Class</th>
              <th>Section</th>
              <th>Actions</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {admissions
              .filter((item) =>
                item.status !== "APPROVED" ||
                !item.className ||
                !item.section
              )
              .map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td className="student-name">{item.student?.name}</td>
                  <td>{item.highestQualification}</td>

                  <td>
                    <span className={`status-badge ${item.status?.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <input
                      className="assignment-input"
                      value={assignments[item.id]?.className || ""}
                      placeholder={item.className || "Enter class"}
                      onChange={(e) =>
                        handleAssignmentChange(item.id, "className", e.target.value)
                      }
                      disabled={item.status !== "APPROVED"}
                    />
                  </td>

                  <td>
                    <input
                      className="assignment-input"
                      value={assignments[item.id]?.section || ""}
                      placeholder={item.section || "Enter section"}
                      onChange={(e) =>
                        handleAssignmentChange(item.id, "section", e.target.value)
                      }
                      disabled={item.status !== "APPROVED"}
                    />
                  </td>

                  <td>
                    <div className="admission-actions">
                      <button
                        className="approve-btn"
                        onClick={() => handleStatus(item.id, "APPROVED")}
                        disabled={item.status === "APPROVED"}
                      >
                        Approve
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() => handleStatus(item.id, "REJECTED")}
                        disabled={item.status === "REJECTED"}
                      >
                        Reject
                      </button>

                      <button
                        className="assign-btn"
                        onClick={() => handleAssign(item.id)}
                        disabled={item.status !== "APPROVED"}
                      >
                        Assign
                      </button>
                    </div>
                  </td>

                  <td>
                    <Link
                      to={`/admin/admission/${item.id}`}
                      className="details-btn"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

            {admissions.filter((item) =>
              item.status !== "APPROVED" ||
              !item.className ||
              !item.section
            ).length === 0 && (
              <tr>
                <td colSpan="8" className="empty-admissions">
                  No pending admissions to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AllAdmissions;
