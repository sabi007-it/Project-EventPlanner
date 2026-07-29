import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import API from "../Services/api";

function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading");
  // loading | auth | no-auth
  const location = useLocation();

  useEffect(() => {
    const verify = async () => {
      try {
        // Check if user is authenticated
        const response = await API.get("/dashboard", { withCredentials: true });
        
        // If we get a valid response, user is authenticated
        if (response.data && response.data.user) {
          setStatus("auth");
        } else {
          // If response doesn't contain user data, treat as not authenticated
          setStatus("no-auth");
        }
      } catch (error) {
        // Handle different error scenarios
        console.error("Authentication verification failed:", error);
        
        // Clear any stored data on authentication failure
        localStorage.clear();
        sessionStorage.clear();
        
        // If it's a 401 error, redirect to login
        if (error.response?.status === 401) {
          // The API interceptor will handle this, but we'll also handle it here
          window.location.href = "/";
        } else {
          setStatus("no-auth");
        }
      }
    };

    verify();
  }, [location.pathname]);

  // Show a nice loading state while checking authentication
  if (status === "loading") {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#0f172a",
        color: "#ffffff",
        fontFamily: "system-ui, sans-serif",
        fontSize: "1.2rem"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "50px",
            height: "50px",
            border: "4px solid rgba(255,255,255,0.1)",
            borderTop: "4px solid #60a5fa",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px"
          }}></div>
          <p>Verifying your session...</p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // If not authenticated, redirect to login page with replace (prevents back navigation)
  if (status === "no-auth") {
    return <Navigate to="/" replace />;
  }

  // If authenticated, render the protected component
  return children;
}

export default ProtectedRoute;