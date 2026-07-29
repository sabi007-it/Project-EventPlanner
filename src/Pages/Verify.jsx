import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../Services/api";
import "./Verify.css";

function Verify() {
  const location = useLocation();
  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const VerifyHandler = async (e) => {
    e.preventDefault();

    if (!otp) {
      return setMessage("Please enter OTP");
    }

    try {
      const res = await API.post("/verify", { email, otp });
      const data = res.data;

      if (data.success) {
        navigate("/dashboard");
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      console.log("Verify error:", err);
      setMessage("Verification Failed");
    }
  };

  // 🔴 BLOCK ACCESS IF NO EMAIL
  if (!email) {
    return (
      <div className="verify-page">
        <div className="verify-container">
          <div className="verify-box">
            <h2>Invalid Access</h2>
            <p>Please register first to verify your account.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="verify-page">

    {message && (
        <div className="popup-overlay" onClick={() => setMessage("")}>
            <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <p>{message}</p>
            </div>
        </div>
    )}

      <div className="verify-container">

        {/* LEFT */}
        <div className="verify-left">
          <div className="verify-left-content">
            <h1>EventPro</h1>
            <h2>Secure Verification</h2>
            <p>Enter the OTP sent to your email to activate your account.</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="verify-right">

          <div className="verify-box">

            <h2>Verify Account</h2>
            <p className="subtitle">We sent a 6-digit code to your email</p>

            <form onSubmit={VerifyHandler}>

              <div className="input-group">
                <label>OTP Code</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  placeholder="Enter OTP"
                />
              </div>

              <button className="verify-btn">
                Verify
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Verify;