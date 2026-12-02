const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function authHeaders() {
  const email = sessionStorage.getItem("authEmail");
  const password = sessionStorage.getItem("authPassword");
  if (!email || !password) return {};
  return { Authorization: `Basic ${btoa(`${email}:${password}`)}` };
}

async function request(path, options = {}, authenticated = true) {
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(authenticated ? authHeaders() : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "Cannot connect to the backend. Check that Spring Boot is running on port 8080.",
    );
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && (data.message || data.error)) ||
      (typeof data === "string" && data) ||
      `Request failed (${response.status})`;
    throw new Error(`${message}`);
  }

  return data;
}

export const api = {
  checkStudentLogin: () => request("/api/students/profile"),
  checkAdminLogin: () => request("/api/admin/test"),
  registerStudent: (payload) =>
    request(
      "/api/students/register",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      false,
    ),
  applyAdmission: (payload) =>
    request("/api/admissions/apply", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getMyAdmission: () => request("/api/admissions/myadmission"),
  getStudentProfile: () => request("/api/students/profile"),
  getAdmissionById: (id) => request(`/api/admissions/${id}`),
  getAllAdmissions: () => request("/api/admissions/all"),
  getAllStudents: () => request("/api/students/all"),
  createOfflineAdmission: (data) =>
    request("/api/admissions/offline", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateAdmissionStatus: (id, status) =>
    request(
      `/api/admissions/status/${id}?status=${encodeURIComponent(status)}`,
      {
        method: "PUT",
      },
    ),
  assignClass: (id, className, section) =>
    request(
      `/api/admissions/assign/${id}?className=${encodeURIComponent(className)}&section=${encodeURIComponent(section)}`,
      {
        method: "PUT",
      },
    ),
  createOfflineStudent: (payload) =>
    request("/api/admin/students/create", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
// console.log("API FILE LOADED:", api.getAllStudents);
