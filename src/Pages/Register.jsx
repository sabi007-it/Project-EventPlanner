import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import API from "../Services/api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const navigate = useNavigate();

  const RegisterHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/register", form);
      const data = res.data;

      setMessage(data.message || "No message received");
      setShowMessage(true);

      if (data.success) {
        setTimeout(() => {
          navigate("/verify", { state: { email: form.email } });
        }, 800);
      }

    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
      setShowMessage(true);
    }
  };

  const closePopup = () => {
    setShowMessage(false);
  };

  return (
    <div className="register-page">

      {/* POPUP */}
      {showMessage && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            {message}
          </div>
        </div>
      )}

      <div className="register-container">

        {/* LEFT */}
        <div className="register-left">
          <div className="left-content">
            <h1>EventPro</h1>
            <h2>Elevate Your Planning Experience.</h2>
          </div>
        </div>

        {/* RIGHT */}
        <div className="register-right">

          <div className="register-box">

            <h2>Create Account</h2>
            <p className="subtitle">Start your journey today</p>

            <form onSubmit={RegisterHandler}>

              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                />
              </div>

              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>

              <button className="register-btn">Register</button>

            </form>

            <p className="login-text">
              Already have an account? <Link to="/">Login</Link>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Register;