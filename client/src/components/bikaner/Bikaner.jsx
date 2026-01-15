import { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
// import Rating from '@mui/material/Rating';
import { Link } from "react-router-dom";
import "../product/button.css";
import "../milan/milan.css";

const Bikaners = () => {
    const { bikaner, addToCart } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");
    const [hoveredCard, setHoveredCard] = useState(null);

    // Define openTime and closeTime
    const openTime = "09:30"; // Opening time (fixed as per your request)
    const closeTime = "21:30"; // Closing time (fixed as per your request)

    // Retrieve the search term from the URL on component mount
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const term = params.get('search');
        if (term) {
            console.log("Search term from URL:", term); // Debugging log
            setSearchTerm(term);  // Set search term from URL
        }
    }, [window.location.search]); // Add URL to dependencies to trigger on changes

    // Filtered products based on the search term
    const filteredProducts = bikaner.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Function to check availability based on openTime and closeTime
    const checkAvailability = () => {
        const [openHour, openMinute] = openTime.split(':');
        const [closeHour, closeMinute] = closeTime.split(':');

        const currentTime = new Date();
        const openDate = new Date();
        openDate.setHours(openHour, openMinute);

        const closeDate = new Date();
        closeDate.setHours(closeHour, closeMinute);

        // Check if current time is within the open and close time range
        return currentTime >= openDate && currentTime <= closeDate;
    };

    const handleAddToCart = (id, title, price, quantity, hotelname, imgSrc) => {
        addToCart(id, title, price, quantity, hotelname, imgSrc);
    };

    return (
        <>
            <div style={styles.container}>
                {/* Search input */}
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search dishes..."
                    style={styles.searchInput}
                />

                <div style={styles.cardContainer}>
                    {filteredProducts.map((product) => {
                        const isAvailable = checkAvailability();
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
                                  <Link to={`/product/bikaner/${product._id}`}>
                                <div style={styles.imageContainer}>
                                    <img src={product.imgSrc} alt={product.title} style={styles.image} />
                                </div>
                                </Link>
                                <div style={styles.details}>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                                        <h1 style={styles.title}>{product.title}</h1>
                                        <div style={{
                                            backgroundColor: "green",
                                            color: "white",
                                            borderRadius: "10%",
                                            padding: "1px",
                                        }}>
                                            {product.rating}☆
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                                        <p>{product?.description}</p>
                                        {/* <p>⏰{product?.cooktime} min</p> */}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        {/* <p>{product?.distance}km</p> */}
                                        {/* <Rating name="half-rating" defaultValue={product.rating} precision={0.5} /> */}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        <p  >Rs.{product?.price}</p>
                                        {/* Display "Closed" if product is not available */}
                                        {isAvailable ? (
                                            <button
                                                type="button"
                                                className="btn btn-outline-warning"
                                                style={styles.button}
                                                onClick={() => handleAddToCart(product?._id, product?.title, product?.price, 1, product.hotelname, product.imgSrc)}
                                            >
                                                Add to Cart
                                            </button>
                                        ) : (
                                            <span style={{ color: 'red', fontWeight: 'bold' }}>Closed</span>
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
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        margin: '20px',
    },
    searchInput: {
        width: '100%',
        padding: '10px',
        fontSize: '16px',
        marginBottom: '20px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        outline: 'none',
    },
    cardContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        flex: '1 1 21%',
        margin: '10px',
        // boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        borderRadius: '8px',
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
        borderRadius: '8px 8px 0 0',
        padding: '4px',
    },
    details: {
        textAlign: 'center',
        padding: '10px',
    },
    title: {
        fontSize: '1.3em',
        marginBottom: '5px',
        color: 'green',
    },
    button: {
        marginTop: '15px',
    },
};

export default Bikaners;
