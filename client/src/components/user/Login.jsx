import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../../context/AppContext";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [toast, setToast] = useState({ message: "", type: "" });
  const { login, googleAuth } = useContext(AppContext);
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 5000); // Hide toast after 3 seconds
  };

  const submitHandle = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      showToast("Login Successful ✅", "success");
      window.location.href = "/";
    } else {
      showToast(result.message || "Login Failed ❌", "error");
    }
  };

  const handleGoogleLoginSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const email = decoded.email;
      const password = "google@123"; // Default password for Google login

      const result = await googleAuth(email, password);

      if (result.success) {
        showToast("welcome Foody", "success");
        localStorage.setItem("token", result.token);
        window.location.href = "/";
      } else {
        showToast(result.message || "Google Login Failed ❌", "error");
        if (result.message?.includes("password")) {
          showToast("Try logging in with email & password instead.", "info");
        }
      }
    } catch (err) {
      console.log("Google login error:", err);
      showToast("Google login crashed ❌", "error");
    }
  };

  const toastStyle = {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: toast.type === "success" ? "#4caf50" : toast.type === "error" ? "#f44336" : "#ff9800",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "5px",
    fontSize: "1rem",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    zIndex: 1000,
    opacity: toast.message ? 1 : 0,
    transition: "opacity 0.5s ease-out",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div
      style={{
        minHeight: "70vh",
        background: "linear-gradient(to right, #fca311, #ff595e)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "10px",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            padding: "30px",
            borderRadius: "20px",
            maxWidth: "400px",
            width: "100%",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
          }}
        >
          <p
            style={{
              textAlign: "center",
              marginBottom: "25px",
              fontSize: "1rem",
              color: "#e63946",
              fontWeight: "bold",
            }}
          >
            BiteBox® Sign Up/Sign In
          </p>

          {/* Google Login Button */}
          <div style={{ marginBottom: "20px" }}>
            <GoogleLogin
              onSuccess={handleGoogleLoginSuccess}
              onError={() => showToast("Google Login Failed ❌", "error")}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#4285F4",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#357ae8")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#4285F4")}
            >
              Login with Google
            </GoogleLogin>
          </div>
          <p style={{ textAlign: "center", marginTop: "18px", fontSize: "0.9rem" }}>
            Don’t have an account?{" "}
            <Link to="/register" style={{ color: "#3f3d56", fontWeight: "600", textDecoration: "none" }}>
              Register here
            </Link>
          </p>
        </div>
       
      </div>

      {/* Toast Message */}
      {toast.message && (
        <div style={toastStyle}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Login;
