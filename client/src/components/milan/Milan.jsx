import { useContext, useState, useEffect } from "react";
import AppContext from "../../context/AppContext";
import Rating from '@mui/material/Rating';
import { Link, useLocation } from "react-router-dom";
import "../product/button.css";
import "./milan.css";
import moment from 'moment-timezone';

const Milan = () => {
    const { milan, addToCart } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState(""); // State to track category filter
    const [showFilterOptions, setShowFilterOptions] = useState(false); // State to show filter options
    const [hoveredCard, setHoveredCard] = useState(null);

    const [isDisabled, setIsDisabled] = useState(false);

    useEffect(() => {
        const checkTime = () => {
            // Get current time in Delhi
            const currentTime = moment().tz('Asia/Kolkata').format('HH:mm');

            // Define the target time and open time (time only, e.g., "22:00" and "09:00")
            const targetTime = '22:00'; // Example target time for disabling the button
            const openTime = '09:00'; // Example open time for enabling the button

            // Compare current time with target time and open time
            if (moment(currentTime, 'HH:mm').isAfter(moment(targetTime, 'HH:mm')) || moment(currentTime, 'HH:mm').isBefore(moment(openTime, 'HH:mm'))) {
                setIsDisabled(true);
            } else {
                setIsDisabled(false);
            }
        };

        // Check time initially
        checkTime();

        // Set interval to check time every minute
        const interval = setInterval(checkTime, 60000);

        // Clear interval on component unmount
        return () => clearInterval(interval);
    }, []);

    // Hook to get search query from the URL
    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const search = queryParams.get('search') || '';  // Get the search term from URL
        setSearchTerm(search);  // Set the search term in state
    }, [location.search]);  // Run when location changes (i.e., when the search term changes)

    // Filtered products based on the search term and filter category
    const filteredProducts = milan
        .filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter(product => {
            if (filterCategory === "") return true; // No filter applied
            return product?.category === filterCategory; // Apply category filter
        });

    const handleAddToCart = (id, title, price, quantity, hotelname, imgSrc) => {
        addToCart(id, title, price, quantity, hotelname, imgSrc);
    };

    return (
        <>
            <div className="search-container mx-5">
                {/* Search Bar */}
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

                {/* Restaurant list style in button.css */}
                <div className="header" style={{ backgroundColor: "pink" }}>
                    <div className="overlay mx-2 my-2">
                        <h1 className="milan">Milan</h1>
                        <h3 className="option">Available For Lunch And Dinner</h3>
                    </div>
                </div>

                <hr />
            </div>

            <div style={styles.container}>
                <div style={styles.cardContainer}>
                    {filteredProducts.map((product) => (
                        <div
                            key={product._id}
                            style={{
                                ...styles.card,
                                backgroundColor: hoveredCard === product._id ? '#f0f8ff' : 'white', // Change color on hover
                            }}
                            onMouseEnter={() => setHoveredCard(product._id)} // Set hovered card on mouse enter
                            onMouseLeave={() => setHoveredCard(null)} // Reset hovered card on mouse leave
                        >
                            <div style={styles.imageContainer}>
                                <img src={product.imgSrc} alt={product.title} style={styles.image} />
                            </div>
                            <div style={styles.details}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <h1 style={styles.title}>{product.title}</h1>
                                    <div style={{
                                        backgroundColor: "green",
                                        color: "white",
                                        borderRadius: "10%",
                                        padding: "1px",
                                        fontfamily: 'Okra, Helvetica, sans-serif',
                                    }}>
                                        {product.rating}★
                                    </div>
                                </div>

                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <p>{product?.description}</p>
                                    {/* <p>⏰{product?.cooktime} min</p> */}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                   
                                    {/* <div style={{ display: "flex", justifyContent: "space-between" }}>
                                        <Rating
                                            name="half-rating"
                                            defaultValue={product.rating}
                                            precision={0.5}
                                        />
                                    </div> */}
                                </div>
                                <div style={{ display: "flex",alignItems: "center", justifyContent: "space-between" }}>
                                    <button type="button" style={{backgroundColor:"white",
                                            color:'black',
                                        }}>Rs.{product?.price}</button>
                                    <button disabled={isDisabled}
                                        type="button"
                                        className="btn btn-outline-warning"
                                        style={styles.button}
                                        onClick={() => handleAddToCart(product?._id, product?.title, product?.price, 1, product.hotelname, product.imgSrc)}
                                    >
                                        {isDisabled ? 'Not Available Now' : 'Add To Cart'}
                                        
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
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
        // boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        margin: '20px',
    },
    cardContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center', // Distributes space between cards
    },
    card: {
        flex: '1 1 21%', // Responsive width, adjust percentage for desired number of cards
        margin: '10px',
        // boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        borderRadius: '8px',
        minWidth: '250px', // Ensures cards have a minimum width
        maxWidth: '300px', // Ensures cards don't exceed a certain width
        transition: 'background-color 0.3s ease', // Smooth transition
    },
    imageContainer: {
        height: '200px', // Increased height for image container
        overflow: 'hidden',
        borderRadius: '20px',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover', // Ensures the image covers the entire container
        borderRadius: '8px 8px 0 0',
        // padding: '4px'
    },
    details: {
        textAlign: 'center',
        padding: '10px',
        fontWeight:'300'
    },
    title: {
        fontSize: '1.3em',
        marginBottom: '5px',
        color: 'black',
        fontWeight:'500'
    },
    rating: {
        color: '#ffc107',
        fontSize: '1em',
        marginBottom: '10px',
        fontWeight:'200',
        fontfamily: 'Okra, Helvetica, sans-serif',
        
    },
    price: {
        fontSize: '1.2em',
        color: '#333',
        marginBottom: '10px',
        fontWeight:'300',
        marginTop: '10px', // Add margin-top for spacing
    },
    button: {
        marginTop: '15px', // Increased margin-top for more space
    },
};

export default Milan;