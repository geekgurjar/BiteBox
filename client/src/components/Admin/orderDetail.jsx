import { useEffect, useRef, useState } from "react";
import { PhoneCall } from "lucide-react";
import { io } from "socket.io-client";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [showStopButton, setShowStopButton] = useState(false);
  const ringtoneRef = useRef(null);

  useEffect(() => {
    // Fetch orders from API
    const fetchOrders = async () => {
      try {
        const response = await fetch("https://api.bitebox.site/api/payment/orders");
        const data = await response.json();
        console.log("📦 Orders fetched from API:", data);
        setOrders(data);
      } catch (error) {
        console.error("❌ Error fetching orders:", error);
      }
    };

    fetchOrders();

    // Socket connection
    let socket;
    try {
      socket = io("https://api.bitebox.site", {
        transports: ["websocket", "polling"],
      });

      socket.on("connect", () => {
        console.log("✅ Socket connected!");
      });

      socket.on("newOrder", (newOrder) => {
        console.log("🆕 New Order received via socket:", newOrder);
        setOrders((prev) => [newOrder, ...prev]);

        const shouldRing = localStorage.getItem("biteboxOrder") === "true";

        if (shouldRing) {
          const ringtone = new Audio("/ringtone.mp3");
          ringtone.loop = true;
          ringtoneRef.current = ringtone;

          ringtone
            .play()
            .then(() => {
              setTimeout(() => {
                setShowStopButton(true);
              }, 5000);
            })
            .catch((err) => {
              console.error("❌ Audio play error:", err);
            });

          if (navigator.vibrate) {
            navigator.vibrate([500, 300, 500, 300, 500]);
          }
        }
      });

      socket.on("connect_error", (err) => {
        console.error("❌ Socket connection error:", err.message);
      });
    } catch (error) {
      console.error("❌ Failed to initialize socket:", error);
    }

    return () => {
      if (socket) socket.disconnect();
    };
  }, []);

  const handleStopRingtone = () => {
    if (ringtoneRef.current) {
      ringtoneRef.current.pause();
      ringtoneRef.current.currentTime = 0;
    }
    setShowStopButton(false);
  };

  const openGoogleMaps = (lat, lng) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, "_blank");
  };

  const handleOrderStatusChange = (orderId, status) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === orderId ? { ...order, status } : order
      )
    );
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ color: "#facc15", fontSize: "28px", marginBottom: "20px" }}>
        BiteBox Orders
      </h1>

      {showStopButton && (
        <button
          onClick={handleStopRingtone}
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          🔕 Stop Ringtone
        </button>
      )}

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order, idx) => (
          <div
            key={idx}
            style={{
              background: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h2 style={{ fontSize: "22px", color: "lightgreen" }}>
              ₹{order.amount}
            </h2>
            <p>
              {order?.userShipping?.fullName} | {order?.userShipping?.mobileNo}
              <a
                href={`tel:${order?.userShipping?.mobileNo}`}
                style={{
                  marginLeft: "10px",
                  background: "#4CAF50",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  color: "white",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                <PhoneCall size={16} style={{ marginRight: "5px" }} /> Call
              </a>
            </p>
            <p>Landmark: {order?.userShipping?.landmark}</p>
            <div
              style={{
                background: "#facc15",
                color: "#1e293b",
                padding: "10px",
                borderRadius: "8px",
                fontWeight: "bold",
                marginTop: "10px",
              }}
            >
              {order?.orderItems?.map((item, i) => (
                <p key={i}>
                  {item.title} - {item.hotelname}
                </p>
              ))}
            </div>

            <button
              onClick={() =>
                openGoogleMaps(
                  order?.userShipping?.latitude,
                  order?.userShipping?.longitude
                )
              }
              style={{
                marginTop: "10px",
                padding: "10px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Open Maps
            </button>

            <div style={{ marginTop: "15px" }}>
              <label style={{ marginRight: "10px", color: "white" }}>
                Delivered:
              </label>
              <input
                type="radio"
                name={`order-${order._id}`}
                value="Delivered"
                checked={order.status === "Delivered"}
                onChange={() =>
                  handleOrderStatusChange(order._id, "Delivered")
                }
                style={{ marginRight: "20px" }}
              />
              <label style={{ marginRight: "10px", color: "white" }}>
                Cancelled:
              </label>
              <input
                type="radio"
                name={`order-${order._id}`}
                value="Cancelled"
                checked={order.status === "Cancelled"}
                onChange={() =>
                  handleOrderStatusChange(order._id, "Cancelled")
                }
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
