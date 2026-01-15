import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VerifyIdentity = () => {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const [showNotification, setShowNotification] = useState(false);
  const navigate = useNavigate();

  const showCustomNotification = (msg, notificationType, redirect = false) => {
    setMessage(msg);
    setType(notificationType);
    setShowNotification(true);

    setTimeout(() => {
      setShowNotification(false);
      if (notificationType === "success" && redirect) {
        localStorage.setItem("biteboxOrder", true);
        if (role === "developer") {
          navigate("/homeAdminPage");
        } else {
          navigate("/OrderEdit");
        }
      }
    }, 2000);
  };

  const handleLogin = () => {
    const credentials = {
      dev: {
        devsanjeevan: "sanjeevan98",
        devtushar: "tushar98",
      },
      delivery: {
        deliveryno100: "delivery98",
        Bchhotud01:"Bite01c",
      },
    };

    if (role === "developer" && credentials.dev[username] === password) {
      showCustomNotification("Verification Successful! Redirecting...", "success", true);
    } else if (role === "delivery" && credentials.delivery[username] === password) {
      showCustomNotification("Verification Successful! Redirecting...", "success", true);
    } else {
      showCustomNotification("Invalid username or password!", "error", false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e293b, #334155)",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          padding: "30px",
          borderRadius: "15px",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <h1 style={{ fontSize: "26px", fontWeight: "bold", color: "#facc15", marginBottom: "20px", textTransform: "uppercase" }}>
          Verify Your Identity
        </h1>
        <select
          style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#475569", color: "white", fontSize: "16px", marginBottom: "15px" }}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="developer">Developer</option>
          <option value="seller">Seller</option>
          <option value="delivery">Delivery</option>
        </select>
        <input
          type="text"
          placeholder="Username"
          style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#475569", color: "white", fontSize: "16px", marginBottom: "10px" }}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: "12px", borderRadius: "8px", background: "#475569", color: "white", fontSize: "16px", marginBottom: "20px" }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          style={{ width: "100%", padding: "14px", background: "#facc15", color: "#1e293b", fontSize: "16px", fontWeight: "bold", borderRadius: "8px", cursor: "pointer" }}
          onClick={handleLogin}
        >
          🔑 Login
        </button>
      </div>
      {showNotification && (
        <div
          style={{ position: "fixed", bottom: "20px", right: "20px", background: type === "success" ? "#4ade80" : "#ef4444", color: "white", padding: "15px", borderRadius: "8px" }}
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default VerifyIdentity;
