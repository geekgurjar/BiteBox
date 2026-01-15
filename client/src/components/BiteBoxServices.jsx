

const BiteBoxServices = () => {
  const services = [
    {
      title: "Wide Variety of Food Options",
      description: "Extensive menu featuring diverse cuisines to cater to all taste preferences."
    },
    {
      title: "Affordable Pricing",
      description: "Competitive pricing on all food items to ensure value for money."
    },
    {
      title: "Weekly Meal Plans",
      description: "Option for users to order meals for the entire week in one go for convenience."
    },
    {
      title: "Home Delivery",
      description: "Efficient delivery service that brings meals directly to the user's doorstep."
    },
    {
      title: "Multiple Payment Methods",
      description: "Supports a range of payment options including: Google Pay, PhonePe, Paytm, UPI ID, Credit/Debit Cards, Net Banking."
    },
    {
      title: "Order Cancellation Policy",
      description: "Users can cancel their order after payment; however, a 60% deduction will be applied to the refund amount."
    },
    {
      title: "Promotions and Discounts",
      description: "Regular promotions and discounts to enhance customer satisfaction and loyalty."
    },
    {
      title: "Customer Support",
      description: "Dedicated customer service team available for inquiries, feedback, and support."
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>BiteBox Services</h1>
      <div style={styles.servicesContainer}>
        {services.map((service, index) => (
          <div key={index} style={styles.serviceCard}>
            <h2 style={styles.serviceTitle}>{service.title}</h2>
            <p style={styles.serviceDescription}>{service.description}</p>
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
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
  },
  heading: {
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center',
  },
  servicesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    width: '100%',
    maxWidth: '1200px',
    padding: '0 10px',
  },
  serviceCard: {
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '15px',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s',
  },
  serviceTitle: {
    fontSize: '18px',
    color: '#28a745',
    marginBottom: '10px',
  },
  serviceDescription: {
    fontSize: '14px',
    color: '#555',
  },
};

export default BiteBoxServices;
