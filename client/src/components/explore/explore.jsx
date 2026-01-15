import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const restaurants = [
  {
    id: 1,
    hotelname: '/offer_launching',
    name: 'Offer',
    image: '/offer.png',
    description: 'Delicious non-vegetarian Indian food recipes.',
  },
  {
    id: 2,
    hotelname: '/Specialoffer',
    name: 'Special offer',
    image: '/special.png',
    description: 'Butter chicken served with naan and rice.',
  },
  {
    id: 3,
    hotelname: '/custom_food',
    name: 'Plan a party',
    image: '/party.png',
    description: 'Assorted Indian dishes including curries and naan.',
  },
  {
    id: 4,
    hotelname: '/Add/fev/dish/user',
    name: 'suggest food',
    image: '/tip.png',
    description: 'Delicious non-vegetarian Indian food recipes.',
  },
  {
    id: 5,
    hotelname: '/meal',
    name: 'customize Tiffin',
    image: '/sketch.png',
  },
  {
    id: 6,
    hotelname: '/grocery',
    name: 'Grocery',
    image: '/grocery.png',
  },
];

const getColumns = (width) => {
  if (width <= 480) return 3; // 3 images per row on small devices
  if (width <= 768) return 4; // 4 images per row on medium devices (tablets)
  if (width <= 1024) return 5; // 5 images per row on larger tablets
  return 6; // 6 images per row for larger screens (desktops)
};

export const Offer = () => {
  const [columns, setColumns] = useState(getColumns(window.innerWidth));

  useEffect(() => {
    const handleResize = () => {
      setColumns(getColumns(window.innerWidth));
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const gridTemplateColumns = `repeat(${columns}, 1fr)`;

  return (
    <div style={{ ...styles.cardContainer, gridTemplateColumns }}>
      {restaurants.map((restaurant) => (
        <Link to={restaurant.hotelname} key={restaurant.id} style={styles.cardLink}>
          <div style={styles.card}>
            <div style={styles.cardInner}>
              <div style={styles.insideCard}>
                <div style={styles.photo}>
                  <img src={restaurant.image} alt={restaurant.name} style={styles.image} />
                </div>
                <div style={styles.restaurantName}>{restaurant.name}</div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

const styles = {
  cardContainer: {
    display: 'grid',
    gap: '1rem', // Adjust gap as needed
    padding: '10px', // Adjust padding for smaller devices
    justifyItems: 'center',
    // backgroundColor:'#ffc300',
    background: "linear-gradient(to right, rgb(250, 183, 12),rgb(250, 183, 12), rgba(221, 61, 61, 0.74))",

    borderBottomLeftRadius: '10%',
    borderBottomRightRadius: '10%',
    // backgroundImage: 'url("/explore.jpg")', // Add your image path here
    // backgroundSize: 'cover', // Ensures it covers the entire div
    // backgroundPosition: 'center', // Centers the background image
    // backgroundRepeat: 'no-repeat',
  },
  cardLink: {
    textDecoration: 'none',
  },
  card: {
    // backgroundColor: '#abc4ff',
    // background: 'linear-gradient(to bottom right, rgba(255, 0, 150, 0.7), rgba(0, 204, 255, 0.7))',
    // border: '1px solid #ddd',
    borderRadius: '0', // No border-radius for the outer div
    textAlign: 'center',
    padding: '10px',
    boxShadow: 'none', // Removed box shadow
    
  },
  cardInner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  insideCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  photo: {
    marginBottom: '10px',
  },
  image: {
    width: '80px', // Fixed image size
    height: '80px', // Fixed image size
    objectFit: 'cover', // Ensures the image fits within the fixed size properly
    display: 'block',
  },
  restaurantName: {
    fontSize: '0.7rem', // Smaller font size for the restaurant name
    fontWeight: 'bold',
    color: '#c1121f',
    marginTop: '10px',
  },
};
