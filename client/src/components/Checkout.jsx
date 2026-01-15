import { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import TableProduct from "./TableProduct";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, userAddress, user, clearCart, url } = useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    calculateSummary();
  }, [cart, user]);

  const calculateSummary = () => {
    let totalQty = 0;
    let totalPrice = 0;

    if (cart?.items) {
      cart.items.forEach((item) => {
        totalQty += item.qty;
        totalPrice += item.price;
      });
    }

    const charge = totalQty <= 3 ? 20 : 9;
    const extraDiscount = totalQty > 3 ? (totalQty - 3) * 5 : 0;
    let finalPrice = totalPrice + charge - extraDiscount;

    // Apply user coins
    const userCoins = user?.coin || 0;
    const finalPriceAfterCoins = Math.max(finalPrice - userCoins, 0);

    setQty(totalQty);
    setPrice(totalPrice);
    setDeliveryCharge(charge);
    setDiscount(extraDiscount);
    setTotalPrice(finalPrice);
    setFinalAmount(finalPriceAfterCoins);
  };

  const handlePayment = async () => {
    try {
      const orderResponse = await axios.post(`${url}/payment/checkout`, {
        amount: finalAmount,  // Coins applied price
        qty,
        cartItems: cart?.items,
        userShipping: userAddress,
        userId: user._id,
      });

      const { orderId, amount: orderAmount } = orderResponse.data;

      const options = {
        key: "your razerpay api",
        amount: orderAmount * 100,
        currency: "INR",
        name: "BiteBox",
        image: "https://bitebox.site/biteboxlogo.png",
        description: "BiteBox Order Payment",
        order_id: orderId,
        handler: async function (response) {
          const paymentData = {
            orderId: response.razorpay_order_id,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            amount: orderAmount,
            orderItems: cart?.items,
            userId: user._id,
            userShipping: userAddress,
          };

          const api = await axios.post(`${url}/payment/verify-payment`, paymentData);
          if (api?.data?.success) {
            clearCart();
            navigate('/confirmOrder');
          }
        },
        prefill: {
          name: userAddress?.fullName,
          contact: userAddress?.mobileNo,
        },
        notes: {
          address: userAddress?.address,
        },
        theme: {
          color: "#E76F51",
        },
        modal: {
          ondismiss: function () {
            const retry = window.confirm("Payment Cancelled. Do you want to retry?");
            if (retry) {
              handlePayment();
            }
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-grid">
        <div className="checkout-right">
          <div style={{ border: '1px solid #ccc', borderRadius: '12px', padding: '8px 12px', backgroundColor: '#FFF8F0', maxWidth: '500px' }}>
            <h5 style={{ fontSize: '14px', marginBottom: '6px', color: '#17750B' }}>Delivery Address</h5>
            <p><strong>Name:</strong> {userAddress?.fullName}</p>
            <p><strong>Phone:</strong> {userAddress?.mobileNo}</p>
            <p><strong>Address:</strong> {userAddress?.address}</p>
          
          </div>
        </div>

        <div className="checkout-left">
          <TableProduct cart={cart} />
        </div>
      </div>

      <p style={{ color: "green", textAlign: "center" }}>
        {/* <strong>Original Total:</strong> <s>₹{totalPrice}</s>   */}
        &nbsp;&nbsp; <strong>Final Amount</strong> ₹{finalAmount}
      </p>

      <div className="checkout-footer my-2" style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="pay-btn" onClick={handlePayment}>Proceed to Pay</button>
      </div>
    </div>
  );
};

export default Checkout;
