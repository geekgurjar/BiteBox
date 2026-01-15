import { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import { Link } from "react-router-dom";

const OrderConfirmation = () => {
  const { userOrder } = useContext(AppContext);
  const [latestOrder, setLatestOrder] = useState({});
  const [showPopup, setShowPopup] = useState(true);
  const [popupStyle, setPopupStyle] = useState({
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 9999,
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    transition: "all 0.5s ease-in-out",
    textAlign: "center",
    width: "250px",
  });
  const [blurBackground, setBlurBackground] = useState(true);

  useEffect(() => {
    if (userOrder) {
      setLatestOrder(userOrder[0]);
    }

    const timer = setTimeout(() => {
      setPopupStyle((prevStyle) => ({
        ...prevStyle,
        position: "relative",
        top: "0",
        left: "0",
        transform: "none",
        zIndex: 1,
        marginBottom: "10px",
        width: "180px",
        padding: "10px",
      }));
      setBlurBackground(false);
      setShowPopup(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [userOrder]);

  return (
    <>
      <div
        style={{
          filter: blurBackground ? "blur(5px)" : "none",
          transition: "filter 0.5s ease",
        }}
      >
        <div className="container my-3">
          <div className="text-center my-4">
            <Link
              to="/track"
              className="btn"
              style={{
                backgroundColor: "#80ed99",
                padding: "8px 16px",
                fontSize: "0.9rem",
                textDecoration: "none",
                borderRadius: "5px",
                color: "#000",
                fontWeight: "bold",
              }}
            >
              ➤ Track Your Order 
            </Link>
          </div>
        </div>

        <div className="container">
          {latestOrder?.orderItems?.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "10px",
                marginBottom: "12px",
                height: "auto",
              }}
            >
              <img
                src={item?.imgSrc}
                alt="order-item"
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginRight: "12px",
                }}
              />
              <div style={{ flex: 1 }}>
                <h5 style={{ fontSize: "14px", marginBottom: "4px" }}>
                  {item?.title}
                </h5>
                <p style={{ fontSize: "13px", margin: 0 }}>
                  Price: ₹{item?.price}
                </p>
                <p style={{ fontSize: "13px", margin: 0 }}>Qty: {item?.qty}</p>
              </div>
            </div>
          ))}

          <div
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "12px",
            }}
          >
            <h4 style={{ marginBottom: "8px", fontSize: "16px" }}>
              Delivery Address
            </h4>
            <ul
              style={{
                fontWeight: "bold",
                paddingLeft: "15px",
                fontSize: "13px",
                margin: 0,
              }}
            >
              <hr />
              <li>Name: {latestOrder?.userShipping?.fullName}</li>
              <li>Phone: {latestOrder?.userShipping?.mobileNo}</li>
              <li>Address: {latestOrder?.userShipping?.landmark}</li>
              <li>{latestOrder?.userShipping?.address}</li>
            </ul>
          </div>
        </div>
      </div>

      {showPopup && (
        <div style={popupStyle}>
          <img
            src="https://cdn-icons-png.flaticon.com/128/6815/6815043.png"
            alt="Confirmed"
            style={{
              width: "60px",
              height: "60px",
              marginBottom: "8px",
            }}
          />
          <p style={{ fontWeight: "bold", fontSize: "14px", margin: 0 }}>
            ORDER CONFIRMED
          </p>
        </div>
      )}
    </>
  );
};

export default OrderConfirmation;
