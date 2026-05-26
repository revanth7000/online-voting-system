import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { authApi, getApiMessage } from "../services/api";
import { useAuth } from "../services/AuthContext";
import { getRegisteredUsers } from "../services/storage";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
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
      const response = await authApi.login(form);
      const message = typeof response.data === "string" ? response.data : "Login Successful";

      if (!message.toLowerCase().includes("successful")) {
        setAlert({ type: "error", message });
        return;
      }

      const savedUser = getRegisteredUsers().find((user) => user.email === form.email);
      const authUser =
        typeof response.data === "object"
          ? response.data
          : savedUser || {
              id: null,
              name: form.email.split("@")[0],
              email: form.email,
              role: "USER",
              voted: false,
            };

      login(authUser);
      setAlert({ type: "success", message: "Login successful. Redirecting..." });
      setTimeout(() => navigate(location.state?.from?.pathname || "/dashboard"), 450);
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page auth-page">
      <div className="auth-panel">
        <span className="eyebrow">Welcome back</span>
        <h1>Login to your secure voting portal</h1>
        <p>Access your dashboard, cast your vote once, and track live results.</p>

        <Alert type={alert?.type} message={alert?.message} />

        <form className="form" onSubmit={handleSubmit}>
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
          <button className="primary-button full" disabled={loading}>
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        <p className="form-note">
          New voter? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
