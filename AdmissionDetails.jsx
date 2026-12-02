
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
function AdmissionDetails() {
  const { id } = useParams();
  
  const navigate = useNavigate();
  const [admission, setAdmission] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getAdmissionById(id)
      .then((data) => setAdmission(data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p>{error}</p>;

  if (!admission) return <p>Loading admission details...</p>;

  return (
    <div>
      <h1>Admission Details</h1>

      <h3>Student Information</h3>
      <p>Name: {admission.student?.name}</p>
      <p>Email: {admission.student?.email}</p>

      <h3>Personal Information</h3>
      <p>Date of Birth: {admission.dateOfBirth}</p>
      <p>Gender: {admission.gender}</p>
      <p>Mobile: {admission.mobileNumber}</p>
      <p>Address: {admission.address}</p>

      <h3>Guardian Information</h3>
      <p>Guardian Name: {admission.guardianName}</p>
      <p>Relationship: {admission.relationship}</p>
      <p>Guardian Mobile: {admission.guardianMobile}</p>

      <h3>Education Information</h3>
      <p>Highest Qualification: {admission.highestQualification}</p>
      <p>Percentage: {admission.percentage}</p>

      <h3>Admission Information</h3>
      <p>Status: {admission.status}</p>
      <p>Class: {admission.className || "Not assigned"}</p>
      <p>Section: {admission.section || "Not assigned"}</p>

      <button onClick={() => navigate("/admin/admissions")}>
        Back to Admissions
      </button>
    </div>
  );
}

export default AdmissionDetails;
