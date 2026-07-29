import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import API from "../Services/api";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const ChangeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const LoginHandler = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return setMessage("All fields are required");
    }

    try {
      const res = await API.post("/login", form);

      if (res.data.success) {
        setMessage(res.data.message);
        navigate("/dashboard");
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
      console.log("This is the error of frontend Login:", err);
    }
  };

  return (
    <div className="login-page">
      {/* ===== POPUP ===== */}
      {message && (
        <div className="popup-overlay" onClick={() => setMessage("")}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <p>{message}</p>
          </div>
        </div>
      )}

      <div className="login-container">
        {/* LEFT SIDE */}
        <div className="login-left">
          <div className="login-left-content">
            <h1>EventPro</h1>
            <h2>Welcome Back.</h2>
            <p>Continue managing your events professionally.</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <div className="login-box">
            <h2>Login</h2>
            <p className="subtitle">Access your account</p>

            <form onSubmit={LoginHandler}>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={ChangeHandler}
                  placeholder="Enter your email"
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={ChangeHandler}
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" className="login-btn">
                Login
              </button>

              {/* GOOGLE LOGIN */}
              <button
                type="button"
                className="google-btn"
                onClick={() => {
                  window.location.href =
                    "http://localhost:4000/eventplanner/google";
                }}
              >
                <FcGoogle className="google-icon" />
                <span>Continue with Google</span>
              </button>
            </form>

            <p className="bottom-text">
              Don't have an account?
              <Link to="/register"> Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;