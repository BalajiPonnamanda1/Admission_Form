
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./ManageStudents.css";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    api.getAllStudents()
      .then((data) => setStudents(data))
      .catch((err) => setError(err.message));
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name?.toLowerCase().includes(search.toLowerCase()) ||
    student.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="manage-students-page">

      <header className="manage-students-header">
        <div>
          <h1>Manage Students</h1>
          <p>View and manage registered student records.</p>
        </div>

        <button
          className="manage-back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Dashboard
        </button>
      </header>

      <section className="students-summary">
        <div>
          <span>Total Students</span>
          <h2>{students.length}</h2>
        </div>
        <div className="students-summary-icon">🎓</div>
      </section>

      {error && <p className="manage-error">{error}</p>}

      <div className="students-table-card">

        <div className="students-table-header">
          <h2>Student Records</h2>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="student-search"
          />
        </div>

        <div className="students-table-wrapper">
          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email Address</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td className="manage-student-name">{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className="student-role">
                      {student.role}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="4" className="no-students">
                    No students found.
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

export default ManageStudents;
