import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode"; // ✅ Latest version compatible

const Register = () => {
  const [formData, setFormData] = useState({ email: "", password: "", confirmPassword: "" });
  const { register, googleAuth } = useContext(AppContext);
  const navigate = useNavigate();
  const [toast, setToast] = useState({ message: "", type: "", showToast: false });

  const { email, password, confirmPassword } = formData;

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandle = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setToast({ message: "Passwords do not match ❌", type: "error", showToast: true });
      return;
    }

    const result = await register(email, password);
    if (result.success) {
      setToast({ message: "Registration Successful ✅", type: "success", showToast: true });
      setTimeout(() => {
        navigate("/login"); // Navigate after toast disappears
        window.location.reload(); // Refresh the page when navigating home
      }, 3000);
    } else {
      setToast({ message: result.message || "Registration Failed ❌", type: "error", showToast: true });
    }
  };

  const handleGoogleRegisterSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const gEmail = decoded.email;
      const gPass = "google@123"; // Default password for Google login

      // Check if user exists
      const result = await googleAuth(gEmail, gPass);

      if (result.success) {
        setToast({ message: "Google Signup Successful ✅", type: "success", showToast: true });
        localStorage.setItem("token", result.token);
        setTimeout(() => {
          navigate("/"); // Redirect to home page after toast disappears
          window.location.reload(); // Refresh the page when navigating home
        }, 3000);
      } else {
        setToast({ message: result.message || "Google Signup Failed ❌", type: "error", showToast: true });

        // In case there's a password conflict, recommend trying email/password login
        if (result.message?.includes("password")) {
          setToast({ message: "Try logging in with email & password instead.", type: "info", showToast: true });
        }
      }
    } catch (err) {
      console.log("Google signup error:", err);
      setToast({ message: "Google signup crashed ❌", type: "error", showToast: true });
    }
  };

  return (
    <div
      style={{
        minHeight: "70vh",
        background: "linear-gradient(to right, #fca311, #ff595e)", // Same gradient as login
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Custom Toast Message */}
      {toast.showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: toast.type === "error" ? "#f44336" : toast.type === "info" ? "#ffa500" : "#4caf50", // Different colors for error, info, and success
            color: "#fff",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "12px", // Smaller font size
            fontWeight: "bold",
            zIndex: 9999,
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "auto",
            maxWidth: "95%",
            transition: "opacity 0.3s ease-in-out",
          }}
        >
          {toast.message}
        </div>
      )}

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
          <h2
            style={{
              textAlign: "center",
              marginBottom: "25px",
              fontSize: "2rem",
              color: "#e63946", // Red color for title
              fontWeight: "bold",
            }}
          >
            BiteBox® SignUp
          </h2>

          {/* Google Signup Button */}
          <div style={{ marginBottom: "20px" }}>
            <GoogleLogin
              onSuccess={handleGoogleRegisterSuccess}
              onError={() => setToast({ message: "Google Signup Failed ❌", type: "error", showToast: true })}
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
              Sign Up with Google
            </GoogleLogin>
          </div>

          {/* Register Form */}
          {/* <form onSubmit={submitHandle}>
            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "600" }}>
                Email
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={onChangeHandler}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "600" }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={onChangeHandler}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", marginBottom: "6px", fontWeight: "600" }}>
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={onChangeHandler}
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                  fontSize: "1rem",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#e63946", // Red button color
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#c82132")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#e63946")}
            >
              Register
            </button>
          </form> */}

          <p style={{ textAlign: "center", marginTop: "18px", fontSize: "0.9rem" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#3f3d56", fontWeight: "600", textDecoration: "none" }}>
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;