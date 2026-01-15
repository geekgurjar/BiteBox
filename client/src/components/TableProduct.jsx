import { useContext, useEffect, useState } from 'react';
import AppContext from '../context/AppContext';

const TableProduct = ({ cart }) => {
  const { decreaseQty, addToCart, user } = useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
  const [charge, setCharge] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [coinsApplied, setCoinsApplied] = useState(0);

  useEffect(() => {
    let qty = 0;
    let price = 0;
    if (cart?.items) {
      for (let i = 0; i < cart?.items?.length; i++) {
        qty += cart.items[i].qty;
        price += cart.items[i].price;
      }
    }
    setPrice(price);
    setQty(qty);
  }, [cart]);

  useEffect(() => {
    handleGetLocation();
  }, []);

  useEffect(() => {
    calculateTotalPrice(price, charge);
  }, [price, charge, user]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLatitude = position.coords.latitude;
          const userLongitude = position.coords.longitude;
          const fixedLatitude = 28.36826789906908;
          const fixedLongitude = 77.3160236460279;
          const distance = calculateDistance(userLatitude, userLongitude, fixedLatitude, fixedLongitude);
          setDeliveryCharge(distance);
        },
        (error) => {
          console.error("Geolocation error:", error);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const setDeliveryCharge = (distance) => {
    let charge = 0;
    if (distance >= 0 && distance < 1) charge = 10;
    else if (distance >= 1 && distance < 2) charge = 25;
    else if (distance >= 2 && distance < 3) charge = 35;
    else charge = 0;

    setCharge(charge);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = degToRad(lat2 - lat1);
    const dLon = degToRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(degToRad(lat1)) * Math.cos(degToRad(lat2)) *
      Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const degToRad = (deg) => deg * (Math.PI / 180);

  const calculateTotalPrice = (price, charge) => {
    let finalPrice = price + charge;
    let appliedCoins = 0;
    if (user && user.coin > 0) {
      appliedCoins = Math.min(user.coin, finalPrice);
      finalPrice -= appliedCoins;
    }
    setCoinsApplied(appliedCoins);
    setTotalPrice(Math.max(finalPrice, 0));
  };

  return (
    <>
      <div className="cart-products" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {cart?.items?.map((product) => (
          <div
            key={product._id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '10px',
              width: '180px',
              background: '#fff',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}
          >
            <h5 style={{ textAlign: 'center', fontSize: '16px', marginBottom: '5px' }}>{product.title}</h5>
            <img src={product.imgSrc} alt={product.title} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
            <div style={{ textAlign: 'center', marginTop: '6px', fontWeight: 'bold', fontSize: '15px', color: '#17750B' }}>₹{product.price}</div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px', alignItems: 'center', gap: '12px' }}>
              <button onClick={() => decreaseQty(product?.productId, 1, product?.title)} style={{ padding: '4px 10px', fontSize: '16px', cursor: 'pointer', border: '1px solid #ccc', borderRadius: '5px' }}>–</button>
              <span style={{ fontWeight: 'bold', fontSize: '14px', minWidth: '20px', textAlign: 'center' }}>{product.qty}</span>
              <button onClick={() => addToCart(product?.productId, product.title, product.price / product.qty, 1, product.imgSrc)} style={{ padding: '4px 10px', fontSize: '16px', cursor: 'pointer', border: '1px solid #ccc', borderRadius: '5px' }}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '25px', textAlign: 'center' }}>
        <h4 style={{ color: '#17750B', fontWeight: 'bold' }}>Total Price: ₹{totalPrice-coinsApplied}/-</h4>
        {coinsApplied > 0 && <p style={{ color: '#17750B', fontWeight: 'bold' }}>Coins Applied: ₹{coinsApplied}</p>}
      </div>
    </>
  );
};

export default TableProduct;