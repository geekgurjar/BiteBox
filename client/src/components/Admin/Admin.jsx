import React from 'react';
import { useNavigate } from 'react-router-dom';

const FoodOptionsPage = () => {
  const navigate = useNavigate();

  const handleAddFood = () => {
    navigate("/homepagefood"); // Redirect to Add Food page
  };
  const edithomeFood = () => {
    navigate("/edithomeproduct"); // Redirect to Add Food page
  };

  const handleOrder = () => {
    navigate("/OrderEdit"); // Redirect to Order page
  };

  const handleMilan = () => {
    navigate("/milanfood"); // Redirect to Milan page
  };

  const handlePizzaLive = () => {
    navigate("/pizzalive"); // Redirect to PizzaLive page
  };
  const handleChinees=()=>{
    navigate("/editchineesfood");
  };
  const handlebikaner=()=>{
    navigate("/editbikanerfood");
  };


  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #1e293b, #334155)",
        padding: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          color: "#facc15",
          marginBottom: "40px",
          textTransform: "uppercase",
        }}
      >
        Food Options
      </h1>
      
      <button
        onClick={handleAddFood}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        Add Food
      </button>
      <button
        onClick={edithomeFood}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        All Food (H)
      </button>

      <button
        onClick={handleOrder}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        Order
      </button>

      <button
        onClick={handleMilan}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        Milan
      </button>

      <button
        onClick={handlebikaner}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        Bikaner
      </button>

      <button
        onClick={handleChinees}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        Chinees
      </button>

      <button
        onClick={handlePizzaLive}
        style={{
          width: "250px",
          padding: "14px",
          background: "#facc15",
          color: "#1e293b",
          fontSize: "16px",
          fontWeight: "bold",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        PizzaLive
      </button>
    </div>
  );
};

export default FoodOptionsPage;
