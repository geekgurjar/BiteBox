import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AppContext from "../../context/AppContext";
import Rating from '@mui/material/Rating';
import { Link } from "react-router-dom";
import { format } from 'date-fns-tz';
import "../product/button.css";
import "../milan/milan.css";

const Chinees = () => {
  const { chinees, addToCart } = useContext(AppContext);
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);

  // Extract search term from the query parameters
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const term = queryParams.get("search");
    if (term) {
      setSearchTerm(term);
    }
  }, [location.search]);

  // Get current IST time in "HH:mm" format
  const getCurrentISTTime = () => {
    const now = new Date();
    return format(now, "HH:mm", { timeZone: 'Asia/Kolkata' });
  };

  // Function to format times safely
  const safeFormatTime = (time) => {
    // Check if time is valid
    if (!time || !/^([01]\d|2[0-3]):([0-5]\d)$/.test(time)) {
      return "00:00"; // Default time if the format is invalid
    }
    return time;
  };

  // Filtered products based on both title and description
  const filteredProducts = chinees
    .filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(product => {
      if (filterCategory === "") return true;
      return product?.category === filterCategory;
    });

  const handleAddToCart = (id, title, price, quantity, hotelname, imgSrc) => {
    addToCart(id, title, price, quantity, hotelname, imgSrc);
  };

  return (
    <>
      <div className="search-container mx-5">
        <div style={{ padding: "10px", display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "300px",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              boxShadow: "0 0 5px rgba(0, 0, 0, 0.1)"
            }}
          />
        </div>

        <div className="header" style={{ backgroundColor: "pink" }}>
          <div className="overlay mx-2 my-2">
            <h1 className="milan">Spicy</h1>
            <h3 className="option">Yummyyyy...</h3>
          </div>
        </div>
        <hr />
      </div>

      <div style={styles.container}>
        <div style={styles.cardContainer}>
          {filteredProducts.map((product) => {
            const currentTime = getCurrentISTTime();
            const openTime = safeFormatTime(product.openTime);
            const closeTime = safeFormatTime(product.closeTime);

            const isOpen = currentTime >= openTime && currentTime < closeTime;

            return (
              <div
                key={product._id}
                style={{
                  ...styles.card,
                  backgroundColor: hoveredCard === product._id ? '#f0f8ff' : 'white',
                }}
                onMouseEnter={() => setHoveredCard(product._id)}
                onMouseLeave={() => setHoveredCard(null)}
              > 
              <Link to={`/product/chinees/${product._id}`}>
              <div style={styles.imageContainer}>
                  <img src={product.imgSrc} alt={product.title} style={styles.image} />
                </div>
              </Link>
               
                <div style={styles.details}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <h1 style={styles.title}>{product.title}</h1>
                    {/* <div style={{
                        backgroundColor: "green",
                        color: "white",
                        borderRadius: "10%",
                        padding: "1px",
                      }}>
                      {product.rating}☆
                    </div> */}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p>{product?.hotelname} </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>

                    {/* <Rating
                      name="half-rating"
                      defaultValue={product.rating}
                      precision={0.5}
                    /> */}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <button type="button" className="btn btn-primary">Rs.{product?.price}</button>
                    {isOpen ? (
                      <button
                        type="button"
                        className="btn btn-outline-warning"
                        style={styles.button}
                        onClick={() => handleAddToCart(product._id, product.title, product.price, 1, product.hotelname, product.imgSrc)}
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <p style={{ color: "red" }}>Closed</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    margin: '20px',
  },
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    flex: '1 1 21%',
    margin: '10px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    borderRadius: '20px',
    minWidth: '250px',
    maxWidth: '300px',
    transition: 'background-color 0.3s ease',
  },
  imageContainer: {
    height: '180px',
    overflow: 'hidden',
    borderRadius: '8px 8px 0 0',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '25px',
    padding: '4px',
  },
  details: {
    textAlign: 'center',
    padding: '10px',
  },
  title: {
    fontSize: '1.3em',
    marginBottom: '5px',
    color: 'black',
  },
  rating: {
    color: '#ffc107',
    fontSize: '1em',
    marginBottom: '10px',
  },
  price: {
    fontSize: '1.2em',
    color: '#333',
    marginBottom: '10px',
    marginTop: '10px',
  },
  button: {
    marginTop: '15px',
  },
};

export default Chinees;
