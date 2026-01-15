import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContext } from "react";
import AppContext from "../context/AppContext";
const SlideInMenu = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { logout, isAuthenticated } = useContext(AppContext);
  // Toggle visibility of the sliding menu
  const handleButtonClick = () => {
    setIsVisible(!isVisible);
  };

  // Close the menu
  const closeMenu = () => {
    setIsVisible(false);
  };

  return (
    <div className="mx-2 my-0" style={{ position: 'relative', padding: '1px' }}>
      {/* Button to open the menu */}
      <button
        onClick={handleButtonClick}
        style={{
            marginTop:'0px',
          padding: '8px 20px',
          fontSize: '15px',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          borderRadius: '5px',
          transition: 'all 0.3s ease',
          backgroundColor: '#4CAF50',
        }}
      >
        ☰
      </button>

      {/* Sliding menu */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: isVisible ? 0 : '-300px', // Hidden off-screen initially
          width: '300px',
          height: '100%',
          backgroundColor: '#fff', // White background
          transition: 'right 0.3s ease-in-out',
          padding: '20px',
          boxShadow: isVisible ? '-3px 0 10px rgba(0,0,0,0.2)' : 'none',
          zIndex: 1000,
        }}
      >
        {/* Cross button to close the menu */}
        <button
          onClick={closeMenu}
          style={{
            position: 'absolute',
            top: '15px',
            left: '15px',
            fontSize: '24px',
            color: '#555',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'color 0.2s ease',
          }}
          onMouseOver={(e) => (e.target.style.color = '#d9534f')}
          onMouseOut={(e) => (e.target.style.color = '#555')}
        >
          &times;
        </button>

        {/* Options based on authentication */}
        <ul style={{ listStyleType: 'none', padding: '50px 0 0', margin: 0 }}>
          {!isAuthenticated && (
            <>
              {/* <li>
                <Link to="/login" className="menu-button" onClick={closeMenu}>
                  Login
                </Link>
              </li> */}
              <li>
                <Link to="/register" className="menu-button" onClick={closeMenu}>
                 SignUp
                </Link>
              </li>
              <li>
                <Link to="/About_us" className="menu-button" onClick={closeMenu}>
                  About Us
                </Link>
                <li>
              <Link to="/BiteBox/Term_of_Service" className="menu-button" onClick={closeMenu}>
                  Terms of service
                </Link>
                <Link to="/bitebox_join" className="menu-button" onClick={closeMenu}>
                 Join BiteBox
                </Link>
              </li>
              </li>
            </>
          )}

          {isAuthenticated && (
            <>
              <li>
                <Link to="/" className="menu-button" onClick={() => { logout(); closeMenu(); }}>
                  Logout
                </Link>
              </li>
              <li>
                <Link to="/profile" className="menu-button" onClick={closeMenu}>
                  Profile
                </Link>
              </li>
              <li>
              <Link to="/BiteBox/Term_of_Service" className="menu-button" onClick={closeMenu}>
                Terms of service
                </Link>
              </li>
              <li>
              <Link to="/About_us" className="menu-button" onClick={closeMenu}>
                  About Us
                </Link>
              </li>

            </>
          )}
        </ul>
      </div>

      {/* Global CSS for styling buttons inside the menu */}
      <style>
        {`
          .menu-button {
            display: block;
            width: 100%;
            padding: 15px;
            margin: 10px 0;
            background-color: #4CAF50;
            color: white;
            text-align: center;
            font-size: 18px;
            border-radius: 5px;
            text-decoration: none;
            transition: background 0.3s ease, transform 0.2s;
          }

          .menu-button:hover {
            background-color: #45a049;
            transform: scale(1.05);
          }
        `}
      </style>
    </div>
  );
};

export default SlideInMenu;
