import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useContext(AppContext);
  const [profilePic, setProfilePic] = useState("");

  useEffect(() => {
    const storedPic = localStorage.getItem("profilePic");
    setProfilePic(storedPic || user?.profilePic || "");
  }, [user]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
        localStorage.setItem("profilePic", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfilePic("");
    localStorage.removeItem("profilePic");
  };

  return (
    <section style={{ backgroundColor: "#f4f5f7", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ width: "100%", maxWidth: "600px", padding: "20px" }}>
        <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 0 15px rgba(0, 0, 0, 0.1)", display: "flex", flexDirection: "column" }}>
          <div style={{ textAlign: "center", padding: "20px", borderBottom: "1px solid #ddd" }}>
            <img
              src={profilePic || "https://cdn-icons-png.flaticon.com/512/10337/10337609.png"}
              alt="Avatar"
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                objectFit: "cover",  // Ensures the image covers the container perfectly
                maxWidth: "100%",
                height: "auto"
              }}
            />
            <p style={{ backgroundColor: "black", color: "white", padding: "10px", borderRadius: "5px", marginBottom: "10px" }}>
              Welcome {user?.name}
            </p>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ margin: "10px 0", padding: "5px", fontSize: "14px", display: "block", width: "100%" }} // Full width input
            />
            <button 
              onClick={handleRemoveImage}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                transition: "background-color 0.3s",
                marginTop: "10px", // Add some space below the input
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#c0392b")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#e74c3c")}
            >
              Remove
            </button>
          </div>
          <div style={{ padding: "20px" }}>
            <h6>Information</h6>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong>Email:</strong>
              <span>{user?.email}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong>Name:</strong>
              <span>{user?.name}</span>
            </div>
            <h6>Other</h6>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong>Subscribe Plans:</strong>
              <span>Null</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong style={{color:"red"}}>BiteBox Coin:</strong>
              <span style={{color:"green"}}>{user?.coin}Rs</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <strong>Order Details:</strong>
              <Link to={"/track"} style={{ color: "#3498db", textDecoration: "none" }}>
                Track Latest Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
