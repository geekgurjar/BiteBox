import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPhoneAlt } from "react-icons/fa";

const OrdersBox = () => {
  const [orders, setOrders] = useState([]);
  const [trackStatus, setTrackStatus] = useState({});

  useEffect(() => {
    axios
      .get("https://api.bitebox.site/api/payment/orders")
      .then((res) => {
        setOrders(res.data);
        const initialStatus = {};
        res.data.forEach((order) => {
          initialStatus[order._id] = order.orderTrack || "";
        });
        setTrackStatus(initialStatus);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleChange = async (id, value) => {
    const currentStatus = trackStatus[id];
    if (value === currentStatus) return;

    setTrackStatus((prev) => ({ ...prev, [id]: value }));

    try {
      await axios.put(`https://api.bitebox.site/api/payment/${id}`, {
        orderTrack: value,
      });
      alert("Order Track Updated Successfully!");
    } catch (err) {
      alert("Error updating orderTrack.");
      console.error(err);
    }
  };

  const getBoxBackgroundColor = (status) => {
    if (status?.toLowerCase().includes("delivered")) return "#d4edda"; // Green
    if (status?.toLowerCase().includes("cancel")) return "#f8d7da"; // Red
    if (status?.toLowerCase().includes("placed")) return "#fff3cd"; // Yellow
    return "#fff";
  };

  const containerStyle = {
    padding: "20px",
    maxWidth: "800px",
    margin: "0 auto",
  };

  const boxStyle = (status) => ({
    display: "flex",
    flexDirection: "column",
    backgroundColor: getBoxBackgroundColor(status),
    border: "2px solid #ff3d3d",
    borderRadius: "14px",
    marginBottom: "12px",
    padding: "10px",
    fontFamily: "Poppins, sans-serif",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    fontSize: "14px",
  });

  const rowStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: "5px",
  };

  const labelStyle = {
    fontWeight: "600",
    width: "40%",
    minWidth: "100px",
    color: "#b30000",
  };

  const valueStyle = {
    width: "60%",
    wordBreak: "break-word",
  };

  const controlPanelStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    alignItems: "center",
    marginTop: "8px",
  };

  const selectStyle = {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "2px solid #ff4d4d",
    backgroundColor: "#fff",
    color: "#b30000",
    fontWeight: "600",
    fontSize: "13px",
  };

  const iconBtnStyle = {
    display: "flex",
    alignItems: "center",
    backgroundColor: "green",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #ff9999",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "13px",
  };

  return (
    <div style={containerStyle}>
      {orders.map((order) => (
        <div key={order._id} style={boxStyle(order.orderTrack)}>
          <div style={rowStyle}>
            <span style={labelStyle}>Full Name:</span>
            <span style={valueStyle}>
              {order?.userShipping?.fullName || "No Name"}
            </span>
          </div>

          <div style={rowStyle}>
            <span style={labelStyle}>Items:</span>
            <span style={valueStyle}>
              {order?.orderItems?.map((item) => `${item.title} (x${item.qty})`).join(", ")}
            </span>
          </div>

          <div style={rowStyle}>
            <span style={labelStyle}>Hotel:</span>
            <span style={valueStyle}>
              {order?.orderItems?.map((item) => `${item.hotelname} (x${item.qty})`).join(", ")}
            </span>
          </div>

          <div style={rowStyle}>
            <span style={labelStyle}>Total Price:</span>
            <span style={valueStyle}>₹{order.amount}</span>
          </div>

          <div style={rowStyle}>
            <span style={labelStyle}>Address:</span>
            <span style={valueStyle}>
              {order?.userShipping?.address}, {order?.userShipping?.landmark}
            </span>
          </div>

          <div style={rowStyle}>
            <span style={labelStyle}>Current Status:</span>
            <span style={valueStyle}>{order.orderTrack}</span>
          </div>

          <div style={controlPanelStyle}>
            <select
              style={selectStyle}
              value={trackStatus[order._id] || ""}
              onChange={(e) => handleChange(order._id, e.target.value)}
            >
              <option value={order.orderTrack}>{order.orderTrack}</option>
              {order.orderTrack !== "Delivered" && (
                <option value="Delivered">Delivered</option>
              )}
              {order.orderTrack !== "cancelled" && (
                <option value="cancelled">cancelled</option>
              )}
              {order.orderTrack !== "Delivered in 2 min" && (
                <option value="Delivered in 2 min">Delivered in 5 min</option>
              )}
              {order.orderTrack !== "On the Way" && (
                <option value="On the Way">On the Way</option>
              )}
              {order.orderTrack !== "Preparing" && (
                <option value="Preparing">Preparing</option>
              )}
              {order.orderTrack !== "Delivered in 20 min" && (
                <option value="Delivered in 20 min">Delivered in 20 min</option>
              )}
              {order.orderTrack !== "Delivered in 10 min" && (
                <option value="Delivered in 10 min">Delivered in 10 min</option>
              )}
              {order.orderTrack !== "Reached Your Location" && (
                <option value="Reached Your Location">Reached Your Location</option>
              )}
               {order.orderTrack !== "Your Food On The Way" && (
                <option value="Your Food On The Way">Your Food On The Way</option>
              )}
            </select>

            {order?.userShipping?.mobileNo && (
              <a
                href={`tel:${order.userShipping.mobileNo}`}
                style={iconBtnStyle}
                title="Call Now"
              >
                <FaPhoneAlt style={{ marginRight: "5px" }} />
                Call
              </a>
            )}

            {order?.userShipping?.latitude && order?.userShipping?.longitude && (
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${order.userShipping.latitude},${order.userShipping.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                style={iconBtnStyle}
              >
                Show Location
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrdersBox;
