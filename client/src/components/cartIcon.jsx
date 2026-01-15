import React from 'react';
import { useContext } from "react";
import { Link } from 'react-router-dom';
import AppContext from "../context/AppContext";


const CartIcon = () => {

    const {  cart } = useContext(AppContext);
  return (
    <Link 
      to="/cart"
      style={{
        position: 'fixed',
        bottom: '40px',  // Adjusted to move the cart icon a bit higher
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: '10px',
        borderRadius: '50px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        textDecoration: 'none'
      }}
    >
      <img 
        src="https://www.rawshorts.com/freeicons/wp-content/uploads/2017/01/orange_shoppictbasket_1484336514.png" 
        alt="" 
        style={{
          width: '30px', 
          height: '30px', 
          marginRight: '8px'
        }} 
      />
      <span style={{
        fontSize: '16px',
        fontWeight: 'bold',
        // color: '#333'
      }}>
        Cart
      </span>
      <span 
        className="position-absolute top-0 start-10 translate-middle badge rounded-pill bg-danger"
        style={{
          fontSize: '15px',
          padding: '10px',
        //   position: 'absolute',
          top: '-2px',
          right: '-12px'
        }}
      >
        {cart?.items?.length}
        <span className="visually-hidden">unread messages</span>
      </span>
    </Link>
  );
}

export default CartIcon;
