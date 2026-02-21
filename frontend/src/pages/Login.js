import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { useState } from "react";
import axios from "axios";

function Login() {
  const navigate = useNavigate();  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:3000/api/login", {
        email,
        password
      });

      // Save the actual JWT token returned by backend
      localStorage.setItem("token", res.data.token);

      // Navigate to employees page
      navigate("/employees");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="logo">IDMS</h1>
        <p className="subtitle">Welcome to HR Admin Panel</p>

        <label>User Name</label>
        <input 
          type="text" 
          placeholder="Enter User Name" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Enter Password</label>
        <input 
          type="password" 
          placeholder="Enter Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="options">
          <label><input type="checkbox" /> Show Password</label>
          <label><input type="checkbox" /> Remember Me</label>
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
