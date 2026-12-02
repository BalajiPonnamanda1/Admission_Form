# Admission Management System — React Frontend

## Run

1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
```

4. Copy `.env.example` to `.env` (or keep the default API URL in `src/services/api.js`).
5. Run:

```bash
npm run dev
```

6. Open the Vite URL, usually `http://localhost:5173`.

## Backend endpoints used

| Feature | Method | Endpoint |
|---|---|---|
| Student registration | POST | `/api/students/register` |
| Student login check | GET | `/api/students/get` |
| Admin login check | GET | `/api/admin/test` |
| Student applies for admission | POST | `/api/admissions/apply` |
| Admin views all admissions | GET | `/api/admissions/all` |
| Admin approves/rejects | PUT | `/api/admissions/status/{id}?status=APPROVED` |
| Admin assigns class/section | PUT | `/api/admissions/assign/{id}?className=10&section=A` |
| Admin creates student for offline admission | POST | `/api/admin/students/create` |
| Admin creates offline admission | POST | `/api/admissions/offline/{studentId}` |

**Important backend note:** The offline admission service method exists in your current backend work, but its controller endpoint has not yet been added. This frontend uses the planned route `POST /api/admissions/offline/{studentId}`. Add that controller mapping to match this URL, or change the URL in `src/services/api.js`.

## Authentication

Your current Spring Security setup uses HTTP Basic authentication. The frontend sends the email/password on each protected API request. Credentials are kept in `sessionStorage` for the current browser tab and cleared on logout.

## CORS

Your Spring Boot controllers should allow `http://localhost:5173`. If you receive a CORS/preflight error, configure CORS globally in Spring Security or ensure the relevant controllers allow this origin and OPTIONS requests.

## Notes

- The frontend assumes the student registration endpoint accepts `{ "name", "email", "password" }` and returns a response body.
- The frontend does not send `student`, `status`, `admissionNumber`, `className`, or `section` in the online admission form. The backend sets those values.
- Admin and student dashboards are separate.
- If your backend returns a different JSON structure, adjust the small response mapping in `src/App.jsx`.
