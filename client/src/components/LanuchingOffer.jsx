import React, { useState, useContext } from 'react';
import AppContext from "../context/AppContext";

// Styles
const cardContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
  maxWidth: '400px',
  margin: '0 auto',
  padding: '0 16px',
};

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '16px',
  margin: '16px 0',
  textAlign: 'center',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  backgroundColor: '#f8f9fa',
  color: '#333',
  position: 'relative',
};

const linkStyle = {
  marginTop: '16px',
  display: 'flex',
  justifyContent: 'space-between',
};

const titleStyle = {
  color: '#ff6347',
};

const paragraphStyle = {
  margin: '10px 0',
  fontSize: '0.9rem',
};

const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle = {
  background: '#fff',
  padding: '20px',
  borderRadius: '8px',
  maxWidth: '500px',
  width: '90%',
};

const closeButtonStyle = {
  marginTop: '20px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '10px',
  borderRadius: '4px',
  cursor: 'pointer',
};

const noteStyle = {
  marginTop: '10px',
  fontSize: '0.8rem',
  color: '#dc3545',
};

const OfferCard = ({ title, discount, details, detailsUrl }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDetailsClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = (e) => {
    if (e.target === e.currentTarget) {
      setIsModalOpen(false);
    }
  };

  return (
    <div>
      <div style={cardStyle}>
        <h5 style={titleStyle}>🌟 {title} </h5>
        <p style={paragraphStyle}>
          Get <strong style={{ color: '#ff4500' }}>{discount}</strong>
        </p>
        <div style={linkStyle}>
          <a href={detailsUrl} style={{ color: '#007bff', textDecoration: 'none' }}></a>
          <a href="#" onClick={handleDetailsClick} style={{ color: '#007bff', textDecoration: 'none' }}>Details</a>
        </div>
      </div>

      {isModalOpen && (
        <div style={modalOverlayStyle} onClick={closeModal}>
          <div style={modalStyle}>
            <h3 style={{ color: '#28a745' }}>Offer Details</h3>
            <p>{details}</p>
            <div style={noteStyle}>
              <strong>Note:</strong> If there is any cashback, a ₹5 service charge will be deducted from your cashback amount.
            </div>
            <button onClick={closeModal} style={closeButtonStyle}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const OfferCardsList = () => {
  const { isAuthenticated } = useContext(AppContext);
  
  const offers = [
    { title: "First 30 users", discount: "Free Pizza or Burger or sandwich if you are one of the first 30 users", detailsUrl: "#" },
    { title: "BiteBox Happy Hour Cashback (4-10 PM)", discount: "Special Offer for YMCA College & Hostel Orders:", detailsUrl: "#" },
    { title: "BiteBox Happy Hour Cashback (4-10 PM)", discount: "	Other Addresses:", detailsUrl: "#" },
    { title: "Tag BiteBox On Social Media offer", discount: "Share & Get Free Spring Rolls: ", detailsUrl: "#" },
    { title: "Referral Bonus:", discount: "Refer a friend to BiteBox, and when your friend places an order above ₹300, you’ll receive ₹50 in BiteBox credits.", detailsUrl: "#" },
    { title: "Lunch Hour Deal (12-1:30 PM)", discount: "Enjoy a flat ₹30 discount on any meal ordered above ₹150 during lunch hours. 5rs service charge ", detailsUrl: "#" },
    { title: "Cashback on Meals:", discount: "Celebrate the weekend with BiteBox’s Lucky Day Offer! Every Saturday and Sunday,", detailsUrl: "#" },
    { title: "Discount on Other Items", discount: "Celebrate the weekend with BiteBox’s Lucky Day Offer! Every Saturday and Sunday,", detailsUrl: "#" },
  ];

  const offerDetails = [
    "Please enter a valid email at sign-up. Bitebox will send you an offer code, valid for 48 hours. Ensure your order is more than Rs. 200 to use this code at checkout.",
    "For orders over ₹250 to an address at YMCA College or Hostel, you’ll enjoy free delivery plus a ₹30 bitebox coin , with only a ₹5 service charge applied.",
    "For orders over ₹230 to addresses outside YMCA College and Hostel, a delivery charge will apply but 50% store as bitebox coin ",
    "Users who share their Chinese meal on social media and tag BiteBox receive a free order of spring rolls on their next purchase of Rs.180 or more.(any meal)",
    "Tell your friend to enter your BiteBox username in the “Referral/coupon code” section at checkout. They should type Referral + YourUsername (e.g., “Referral + JohnDoe”).",
    "This offer is perfect for anyone looking to enjoy their favorite dishes without breaking the bank. Simply meet the ₹150 minimum, and when your meal arrives, you’ll get 30 bitebox coin  instantly. So, whether you’re in the mood for a quick snack or a full meal, BiteBox has you covered with lunchtime savings delivered right to your door!.",
    "When you order any meal from our lunch or dinner section for ₹230 or more, you’ll receive 50 bitebox coin  at the time of delivery. This means you can enjoy your favorite dishes while also saving some money, making it a perfect option for lunch breaks or family dinners.",
    "In addition to the meal cashback, if you choose to order any other items (such as snacks, d rinks, or desserts) and your total exceeds ₹310, you’ll receive an instant ₹50 discount on your order. This offer encourages you to explore our full menu and try out some tasty treats alongside your meals."
  ];

  return (
    <>
    <p style={{color:"green",textAlign:"center"}}>Note:At a time only one offer applicable</p>
    <div style={cardContainerStyle}>
      {offers.map((offer, index) => (
        <OfferCard key={index} {...offer} details={offerDetails[index]} />
      ))}
    </div>
    </>
  );
};

export default OfferCardsList;
