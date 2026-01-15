import { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import ShowOrderProduct from "./user/ShowOrderProduct";

const OrderStatus = () => {
  const { userOrder } = useContext(AppContext);
  const [latestOrder, setLatestOrder] = useState({});
  const [refresh, setRefresh] = useState(false); // used to trigger re-render

  // Auto refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefresh(prev => !prev); // toggle to force re-render
    }, 5000);

    return () => clearInterval(interval); // clear on unmount
  }, []);

  useEffect(() => {
    if (userOrder) {
      setLatestOrder(userOrder[0]);
    }
  }, [userOrder, refresh]); // re-run on userOrder or refresh

  const showContactInfo = latestOrder?.orderItems?.some((item) => item?.qty >= 1);

  return (
    <>
      <div className="container my-3">
        <h2 className="text-center" style={{ color: "red" }}>
          Track your Order From Here
        </h2>

        {showContactInfo && (
          <div
            style={{
              textAlign: "center",
              backgroundColor: "#ffefc6",
              padding: "8px 12px",
              borderRadius: "8px",
              marginTop: "10px",
              color: "#333",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            For any query contact us on <span style={{ color: "#e63946" }}>9263592414</span>
          </div>
        )}
      </div>

      <div className="container">
        {/* Order Items */}
        {latestOrder?.orderItems?.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          >
            <img
              src={item?.imgSrc}
              alt="order-item"
              style={{
                width: "80px",
                height: "80px",
                objectFit: "cover",
                borderRadius: "10px",
                marginRight: "15px",
              }}
            />
            <div>
              <h5 style={{ fontSize: "16px", marginBottom: "5px" }}>{item?.title}</h5>
              <p style={{ fontSize: "14px", margin: 0 }}>Price: ₹{item?.price}</p>
              <p style={{ fontSize: "14px", margin: 0 }}>Qty: {item?.qty}</p>
            </div>
          </div>
        ))}

        {/* Shipping Info */}
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "20px",
          }}
        >
          <h4 style={{ marginBottom: "10px" }}>Order & Delivery Info</h4>
          <ul style={{ fontWeight: "bold", fontSize: "14px", paddingLeft: "15px" }}>
            <li>Order ID: {latestOrder?.orderId}</li>
            <li>Name: {latestOrder?.userShipping?.fullName}</li>
            <li style={{ color: "green", backgroundColor: "#ffb3c6", padding: "4px", borderRadius: "4px" }}>
              Order Status: {latestOrder?.orderTrack}
            </li>
            <hr />
            <li>Phone: {latestOrder?.userShipping?.mobileNo}</li>
            <li>Address: {latestOrder?.userShipping?.landmark}</li>
            <li>{latestOrder?.userShipping?.address}</li>
          </ul>
        </div>

        <div style={{ textAlign: "center", fontWeight: "bold", color: "#ff595e" }}>
          ❤️ Thanks for choosing BiteBox!
        </div>
      </div>
    </>
  );
};

export default OrderStatus;
