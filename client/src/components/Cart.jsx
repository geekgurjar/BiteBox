import { Link } from "react-router-dom";
import "./cart.css";
import AppContext from "../context/AppContext";
import { useContext, useEffect, useState } from "react";
import ButtonWithLoader from "./LoadingButton";

const Cart = () => {
  const { cart, decreaseQty, addToCart, removeFromCart, clearCart, user } = useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
  const [charge, setCharge] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [originalTotal, setOriginalTotal] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 401);
  const [locationInfo, setLocationInfo] = useState('');
  const [distanceInfo, setDistanceInfo] = useState('');
  const [isCheckoutDisabled, setIsCheckoutDisabled] = useState(false);
  const [isLocationFetched, setIsLocationFetched] = useState(false);
  const [deliveryMessage, setDeliveryMessage] = useState('');
  const [coinsApplied, setCoinsApplied] = useState(0);
  const [discountMessage, setDiscountMessage] = useState('');
  const [orderDiscount, setOrderDiscount] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 401);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let q = 0, p = 0;
    if (cart?.items) {
      for (let i = 0; i < cart.items.length; i++) {
        q += cart.items[i].qty;
        p += cart.items[i].price;
      }
    }
    setPrice(p);
    setQty(q);

    let disc = 0;
    if (q > 3) disc = (q - 3) * 5;
    setOrderDiscount(disc);
    calculateTotalPrice(p, charge, disc);
  }, [cart, charge]);

  const calculateTotalPrice = (price, charge, disc = orderDiscount) => {
    let final = price + charge - disc;
    setOriginalTotal(price + charge);
    if (user && typeof user.coin === 'number' && user.coin > 0) {
      const coinsToApply = Math.min(user.coin, final);
      final -= coinsToApply;
      setCoinsApplied(coinsToApply);
    } else {
      setCoinsApplied(0);
    }
    setTotalPrice(final);
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const userLat = pos.coords.latitude;
          const userLong = pos.coords.longitude;
          const shopLat = 28.3682678990690;
          const shopLong = 77.3160236460279;
          const distance = calculateDistance(userLat, userLong, shopLat, shopLong);
          setLocationInfo(`Lat: ${userLat}, Long: ${userLong}`);
          setDistanceInfo(`Distance from Shop: ${distance.toFixed(2)} km`);
          setDeliveryCharge(distance);
          setIsLocationFetched(true);
        },
        (err) => handleGeolocationError(err)
      );
    } else {
      alert("Geolocation not supported.");
    }
  };

  const setDeliveryCharge = (distance) => {
    let chg = 0;
    let msg = '';
    let disableCheckout = false;

    if (distance > 3) {
      disableCheckout = true;
      msg = "You are not within our delivery range.";
    } else {
      if (qty <= 3) {
        chg = 20;
        setDiscountMessage('');
      } else {
        chg = 7;
        setDiscountMessage('You got delivery discount for ordering more than 3 items!');
      }
    }

    setCharge(chg);
    setDeliveryMessage(msg);
    setIsCheckoutDisabled(disableCheckout);
    calculateTotalPrice(price, chg);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = degToRad(lat2 - lat1);
    const dLon = degToRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(degToRad(lat1)) * Math.cos(degToRad(lat2)) *
      Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const degToRad = (deg) => deg * (Math.PI / 180);

  const handleGeolocationError = (error) => {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        alert("Location permission denied.");
        break;
      case error.POSITION_UNAVAILABLE:
        alert("Location unavailable.");
        break;
      case error.TIMEOUT:
        alert("Location request timed out.");
        break;
      default:
        alert("Unknown location error.");
    }
  };

  return (
    <div style={{ backgroundColor: "#fff3e0", minHeight: "100vh", paddingBottom: "60px" }}>
      {qty < 1 && (
        <Link to="/" className="my-5" style={{ textAlign: "center", textDecoration: "none" }}>
          <span className="material-symbols-outlined" style={{ fontSize: "3rem", display: 'block' }}>
            shopping_cart
          </span>
          <h4 style={{ color: "#003049" }}>Your cart is empty. Start ordering now!</h4>
        </Link>
      )}

      {qty > 0 && (
        <>
          <div className="d-flex justify-content-center mt-2">
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => {
                if (window.confirm("Clear all items from cart?")) clearCart();
              }}
            >
              Clear Cart
            </button>
          </div>

          {cart.items.map((product) => (
            <div key={product._id} className="container my-2">
              <div className="d-flex justify-content-center row">
                <div className="col-md-8">
                  <div className="d-flex justify-content-between align-items-center bg-white p-2 rounded shadow-sm" style={{ fontSize: "14px" }}>
                    <div style={{ width: "60px" }}>
                      <img src={product.imgSrc} className="rounded" width="100%" alt="product" />
                      <p className="text-muted text-center m-0" style={{ fontSize: "10px" }}>{product.hotelname}</p>
                    </div>
                    <div style={{ flex: 1, textAlign: "center" }}>
                      <b>{product.title}</b>
                    </div>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-sm btn-light my-2"
                        onClick={() => {
                          decreaseQty(product.productId, 1, product.title);
                          window.location.reload();
                        }}
                      >-</button>
                      <span className="mx-2">{product.qty}</span>
                      <button
                        className="btn btn-sm btn-light my-2"
                        onClick={() => {
                          addToCart(
                            product.productId,
                            product.title,
                            product.price / product.qty,
                            1,
                            product.hotelname,
                            product.imgSrc,
                            product.cooktime
                          );
                          window.location.reload();
                        }}
                      >+</button>
                    </div>
                    <div style={{ minWidth: "60px", textAlign: "right" }}>
                      ₹{product.price}
                    </div>
                    <i onClick={() => removeFromCart(product.title)} className="fa fa-trash text-danger" style={{ cursor: "pointer" }}></i>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Pricing Summary */}
          <div className="container my-3">
            <div className="mx-auto p-3 rounded" style={{
              maxWidth: "420px",
              backgroundColor: "#fffefc",
              border: "1px solid #eee",
              boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
              fontSize: "14px"
            }}>
              {/* <div className="d-flex justify-content-between">
                <span><strong>Qty</strong></span>
                <span>{qty}</span>
              </div> */}
              <div className="d-flex justify-content-between">
                <span><strong>Subtotal</strong></span>
                <span>₹{price}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span><strong>Delivery</strong></span>
                <span>₹{charge}</span>
              </div>
              <div className="d-flex justify-content-between mt-2">
                <span style={{ fontWeight: "bold" }}>Original Total</span>
                <span style={{ textDecoration: "line-through", color: "#999" }}>₹{originalTotal}</span>
              </div>
              <div className="d-flex justify-content-between mt-1">
                <span><strong>Order Discount</strong></span>
                <span style={{ color: "#009688" }}>₹{orderDiscount}</span>
              </div>
              <div className="d-flex justify-content-between mt-2" style={{ fontWeight: "bold", color: "#388e3c" }}>
                <span>Final Total</span>
                <span>₹{totalPrice}</span>
              </div>

              {coinsApplied > 0 && (
                <div className="mt-2 text-success text-center" style={{ fontSize: "13px" }}>
                  BiteBox Coin Applied: ₹{coinsApplied}
                </div>
              )}

              {discountMessage && (
                <div className="mt-2 text-success text-center" style={{ fontSize: "13px" }}>
                  {discountMessage}
                </div>
              )}

              {deliveryMessage && (
                <div className="text-danger text-center mt-2">{deliveryMessage}</div>
              )}

              <div className="text-center mt-3">
                {!isLocationFetched ? (
                  <div onClick={handleGetLocation}>
                    <ButtonWithLoader />
                  </div>
                ) : (
                  <Link to="/shipping" className={`btn btn-success ${isCheckoutDisabled ? 'disabled' : ''}`}>
                    Proceed to Checkout
                  </Link>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;