import React, { useEffect } from 'react';

const BrevoConversations = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://conversations-widget.brevo.com/brevo-conversations.js';

    window.BrevoConversationsID = '671dd0f70dc62aafe60b4a3f';
    window.BrevoConversations = window.BrevoConversations || function() {
      (window.BrevoConversations.q = window.BrevoConversations.q || []).push(arguments);
    };

    if (document.head) {
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup: Remove the script when the component unmounts
      if (document.head) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return null; // This component doesn't render any visible output
};

export default BrevoConversations;