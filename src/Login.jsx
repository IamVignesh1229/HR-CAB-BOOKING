import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./logi.css";

function Login() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  // handleChange for controlled inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/login", data);
      console.log(response);
      // assuming backend returns { username, role, email, message }
      alert(response.data.message || `Logged in as ${response.data.role}`);

      localStorage.setItem("username", response.data.username);
      localStorage.setItem("email", response.data.email);
      localStorage.setItem("role", response.data.role);

      // use case-insensitive check just in case
      const role = response.data.role;

      if (role === "HR") {
        navigate("/hrdashboard");
      } else if (role === "driver") {
        navigate("/driverdashboard");
      } else if (role === "admin") {
        navigate("/admindashboard");
      } else {
        // fallback page if needed
        navigate("/");
      }
    } catch (err) {
      console.log(err);
      alert(err.response?.data || "An error occurred");
    }
  };

  return (
    <div className="login-container">
  <div className="login-image"></div>

<div className="login-form-wrapper">
  <form className="login-card" onSubmit={handleSubmit}>
    <h1 className="card-title">Login</h1>

    <label className="card-label">Email</label>
    <input
      className="card-input"
      name="email"
      type="email"
      placeholder="example@example.com"
      value={data.email}
      onChange={handleChange}
    />

    <label className="card-label">Password</label>
    <input
      className="card-input"
      name="password"
      type="password"
      placeholder="********"
      value={data.password}
      onChange={handleChange}
    />

    <button className="card-button" type="submit">Sign in</button>
  </form>
</div>
</div>

  );
}

export default Login;
