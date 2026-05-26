import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { authApi, getApiMessage } from "../services/api";
import { useAuth } from "../services/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { login, rememberRegisteredUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setAlert(null);

    try {
      const response = await authApi.register({ ...form, voted: false });
      const registeredUser = response.data;
      rememberRegisteredUser(registeredUser);
      login(registeredUser);
      setAlert({ type: "success", message: "Registration successful. Opening dashboard..." });
      setTimeout(() => navigate(registeredUser.role === "ADMIN" ? "/admin" : "/dashboard"), 500);
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page auth-page">
      <div className="auth-panel wide">
        <span className="eyebrow">Voter onboarding</span>
        <h1>Create your account</h1>
        <p>Register with a role, then enter the secure dashboard immediately.</p>

        <Alert type={alert?.type} message={alert?.message} />

        <form className="form two-col" onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="USER">Voter</option>
              <option value="ADMIN">Admin</option>
            </select>
          </label>
          <button className="primary-button full span-two" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="form-note">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
