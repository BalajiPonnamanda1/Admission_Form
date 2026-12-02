import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {

  const role = sessionStorage.getItem("role");
  const email = sessionStorage.getItem("authEmail");

  if (!email || !role) {
    return <Navigate to="/" replace />;
  }

  if (role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;