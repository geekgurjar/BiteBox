import React from 'react';

const ContactMeButton = () => {
  const email = "biteboxtiffin@gmail.com";
  const subject = "Contact from Website";
  const body = "Hello, I would like to get in touch...";

  const handleClick = () => {
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <button onClick={handleClick} style={{ padding: '10px 20px', fontSize: '16px' }}>
        Contact Me
      </button>
    </div>
  );
};

export default ContactMeButton;
