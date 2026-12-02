
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import "./Register.css";


function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await api.registerStudent(form);
      alert("Registration successful! Please login.");
      navigate("/");
    } catch (error) {
      console.log(error);
      setMessage(error.message);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-logo">A</div>

        <h1>Create Account</h1>
        <p className="register-subtitle">
          Join AdmitFlow and start your admission journey.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {message && <p className="register-error">{message}</p>}

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <p className="register-footer">
          Already have an account?
          <button type="button" onClick={() => navigate("/")}>
            Login
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;
