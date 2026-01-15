import React from 'react';

const PrivacyPolicy = () => {
  const policyPoints = [
    {
      title: "Information Collection",
      description: "We collect personal information such as name, contact details, delivery address, and payment information to process orders."
    },
    {
      title: "Use of Information",
      description: "Collected information is used for order processing, communication regarding orders, and improving our services."
    },
    {
      title: "Data Security",
      description: "We implement reasonable security measures to protect user information from unauthorized access and misuse."
    },
    {
      title: "Payment Information",
      description: "Payment details are securely processed through trusted third-party payment gateways. We do not store sensitive payment information."
    },
    {
      title: "Cookies",
      description: "Our website may use cookies to enhance user experience and analyze website traffic."
    },
    {
      title: "User Rights",
      description: "Users have the right to access, correct, or delete their personal information. They can also request details on how their data is used."
    },
    {
      title: "Third-Party Sharing",
      description: "We do not share personal information with third parties except for necessary services like payment processing and delivery."
    },
    {
      title: "Policy Updates",
      description: "We reserve the right to update our privacy policy. Users will be notified of significant changes through email or website notifications."
    },
    {
      title: "Contact Information",
      description: (
        <span>
          Users can contact us for questions or concerns regarding our privacy policy at{' '}
          <a href="https://instagram.com/bitebox.site" style={styles.link} target="_blank" rel="noopener noreferrer">
            @bitebox.site
          </a>,{' '}
          <a href="tel:9263592414" style={styles.link}>
            9263592414
          </a>, or{' '}
          <a href="mailto:biteboxtiffin@gmail.com" style={styles.link}>
            biteboxtiffin@gmail.com
          </a>.
        </span>
      )
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Privacy Policy</h1>
      <div style={styles.policyContainer}>
        {policyPoints.map((point, index) => (
          <div key={index} style={styles.policyCard}>
            <h2 style={styles.policyTitle}>{point.title}</h2>
            <p style={styles.policyDescription}>{point.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#f2f2f2',
    minHeight: '100vh',
  },
  heading: {
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center',
    fontSize: '24px',
    fontWeight: 'bold',
  },
  policyContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    width: '100%',
    maxWidth: '1200px',
    padding: '0 10px',
  },
  policyCard: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '15px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s',
    overflow: 'hidden',
  },
  policyTitle: {
    fontSize: '18px',
    color: '#007bff',
    marginBottom: '10px',
  },
  policyDescription: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.5',
  },
  link: {
    color: '#007BFF',
    textDecoration: 'none',
  },
};

export default PrivacyPolicy;
