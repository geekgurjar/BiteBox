// import React, { useState } from 'react';
// import { Copy } from 'lucide-react'; // Make sure you have lucide-react installed

// const containerStyle = {
//   maxWidth: '600px',
//   margin: '20px auto',
//   padding: '20px',
//   fontFamily: 'Arial, sans-serif',
// };

// const cardStyle = {
//   backgroundColor: '#fff8e1',
//   border: '1px solid #ffe082',
//   borderRadius: '10px',
//   padding: '16px',
//   marginBottom: '16px',
//   boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
// };

// const titleStyle = {
//   color: '#ff6f00',
//   fontSize: '1.1rem',
//   fontWeight: 'bold',
//   marginBottom: '6px',
// };

// const descriptionStyle = {
//   fontSize: '0.95rem',
//   color: '#555',
// };

// const couponBox = {
//   marginTop: '10px',
//   backgroundColor: '#fff3cd',
//   border: '1px dashed #ffc107',
//   padding: '8px 12px',
//   borderRadius: '6px',
//   display: 'inline-flex',
//   alignItems: 'center',
//   cursor: 'pointer',
//   fontWeight: 'bold',
//   color: '#ff6f00',
// };

// const copiedStyle = {
//   fontSize: '0.8rem',
//   marginLeft: '8px',
//   color: 'green',
// };

// const noteStyle = {
//   fontSize: '0.8rem',
//   textAlign: 'center',
//   marginTop: '20px',
//   color: '#d63384',
// };

// const offers = [
//   {
//     title: "🎉 First Order Bonus",
//     description: "Is this your first order? Get ₹30 instant discount on orders above ₹199.",
//     code: "YMCAFIRST"
//   },
//   {
//     title: "🎁 Order above ₹210",
//     description: "Get 2 Free Maggi packets with your meal.",
//     code: "YMCA200MAGGI"
//   },
//   {
//     title: "🍽 Order more than 3 items (same or mixed)",
//     description: "Get 2 Free Maggi on your next order.",
//     code: "YMCA3PLUS"
//   },
//   {
//     title: "🚚 YMCA Address Offer",
//     description: "Free delivery + ₹20 BiteBox Coins on orders above ₹250. ₹5 service charge applies.",
//     code: "YMCA30"
//   },
//   {
//     title: "📸 Tag & Win Offer",
//     description: "Tag BiteBox on social media with your  meal and get free Spring Rolls on your next order above ₹180.",
//     code: "TAGBITEROCKS"
//   },
//   // {
//   //   title: "👯‍♀️ Refer & Earn",
//   //   description: "Refer a friend. If they place an order above ₹300, you get ₹50 BiteBox credit.",
//   //   code: "REFERYMCA"
//   // },
//   {
//     title: "🍔 Combo = Free Burger",
//     description: "Make a combo from the Combo section and get a free Burger.",
//     code: "COMBOBURGER"
//   },
//   {
//     title: "💸 Order Above ₹150 Cashback",
//     description: "Order above ₹150 and get your delivery charge refunded at the time of delivery.",
//     code: "YMCA150CASH"
//   },
  
//   {
//     title: "🌙 Late Night Craving Deal (After 8PM)",
//     description: "Order after 8 PM and get a free Cold Drink with your meal above ₹160.",
//     code: "YMCA8PM"
//   },
//   // {
//   //   title: "🥗 Healthy Combo Reward",
//   //   description: "Order 1 Salad + 1 Sandwich combo and get ₹20 cashback in BiteBox coins.",
//   //   code: "YMCAFIT20"
//   // },
//   {
//     title: "🍧 Sunday Chill Treat",
//     description: "Order above ₹250 on Sunday and get a free Ice Cream.",
//     code: "SUNDAYYMCA"
//   }
// ];

// const YMCAOffers = () => {
//   const [copiedIndex, setCopiedIndex] = useState(null);

//   const handleCopy = async (code, index) => {
//     try {
//       await navigator.clipboard.writeText(code);
//       setCopiedIndex(index);
//       setTimeout(() => setCopiedIndex(null), 2000);
//     } catch (err) {
//       console.error("Copy failed:", err);
//     }
//   };

//   return (
//     <div style={containerStyle}>
//       <h2 style={{ textAlign: 'center', color: '#ff6f00' }}>🔥 YMCA Girls Hostel Offers</h2>
//       <p style={{ fontSize: '0.85rem', color: '#444' }}>
//   Each user can use an offer only once. If the same offer is used again, it will no longer be valid.
//   <br />
//   <span style={{ fontSize: '0.75rem', color: '#d63384' }}>
//     *Note: Discount or cashback won't be visible at the time of ordering. You will receive the applicable amount in cash or UPI on the same number during delivery.
//   </span>
// </p>



//       {offers.map((offer, index) => (
//         <div key={index} style={cardStyle}>
//           <div style={titleStyle}>{offer.title}</div>
//           <div style={descriptionStyle}>{offer.description}</div>
//           <div style={couponBox} onClick={() => handleCopy(offer.code, index)}>
//             {offer.code}
//             <Copy size={18} style={{ marginLeft: '8px' }} />
//             {copiedIndex === index && <span style={copiedStyle}>Copied!</span>}
//           </div>
//         </div>
//       ))}

//       <div style={noteStyle}>Note: At a time, only one offer can be applied.</div>
//     </div>
//   );
// };

// export default YMCAOffers;

import React from 'react'

const Specialoffer = () => {
  return (
    <div>
      offer added soon
    </div>
  )
}

export default Specialoffer
