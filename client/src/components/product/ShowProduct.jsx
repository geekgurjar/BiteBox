import { useContext, useEffect, useState, useRef } from "react";
import AppContext from "../../context/AppContext.jsx";
import Rating from '@mui/material/Rating';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./button.css";
import { Home } from "../resturents/Resturent.jsx";
import Slider from "../imageSlider/Slider.jsx";
import ImageSlider from "../imageSlider/ImageSlider.jsx";
import Accordion from "./Faq";
import { Link } from "react-router-dom";
import { Offer } from "../explore/explore.jsx";
import SearchComponent from "../SearchProducts.jsx";
import { format } from 'date-fns-tz';

const ShowProduct = () => {
    const { products, isAuthenticated, addToCart } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [hoveredCard, setHoveredCard] = useState(null);
    const [filterCategory, setFilterCategory] = useState("");
    const [showFilterOptions, setShowFilterOptions] = useState(false);
    const [showLoginCard, setShowLoginCard] = useState(false);

    // Ref for search bar
    const searchRef = useRef(null);
    const [isSticky, setIsSticky] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);

        const loginTimer = setTimeout(() => {
            setShowLoginCard(true);
        }, 2000);

        return () => {
            clearTimeout(timer);
            clearTimeout(loginTimer);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (!searchRef.current) return;

            const searchTop = searchRef.current.getBoundingClientRect().top;
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && searchTop <= 0) {
                setIsSticky(true);
            } else if (currentScrollY < lastScrollY && currentScrollY <= searchRef.current.offsetTop) {
                setIsSticky(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    // Function to get the current time in IST
    const getCurrentISTTime = () => {
        return format(new Date(), 'HH:mm', { timeZone: 'Asia/Kolkata' });
    };

    const filteredProducts = products
        .filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter(product => {
            if (filterCategory === "") return true;
            return product?.category === filterCategory;
        });

    const handleAddToCart = (id, title, price, quantity, imgSrc) => {
        addToCart(id, title, price, quantity, " ", imgSrc);
    };

    return (
        <>
            {!isAuthenticated && showLoginCard && (
                <div style={{
                    position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
                    backgroundColor: 'white', borderRadius: '8px', padding: '20px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', textAlign: 'center', zIndex: 1000,
                    width: '80%', maxWidth: '300px', animation: 'fadeIn 2s ease-in-out'
                }}>
                    <img
                        src="https://img.freepik.com/free-vector/sale-offer-label-banner-discount-offer-promotion_157027-1250.jpg"
                        alt="Login" style={{ width: '100%', borderRadius: '8px' }}
                    />
                    <div style={{ marginTop: '10px' }}>
                        <Link to={"/login"} style={{ backgroundColor: '#4CAF50', color: 'white', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>Login</Link>
                        <Link to={"/register"} style={{ backgroundColor: '#386641', color: 'white', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>Sign Up</Link>
                        <button style={{ backgroundColor: '#FF6347', color: 'white', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }} onClick={() => setShowLoginCard(false)}>Not Now</button>
                    </div>
                </div>
            )}

            <div className="carousel slide my1 mx-1" data-bs-ride="carousel" style={{ display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#cdb4db" }}>
                <Slider />< ImageSlider/>
            </div>

            <div ref={searchRef} style={{      background: "linear-gradient(to right, rgb(250, 183, 12),rgb(250, 183, 12), rgba(221, 61, 61, 0.74))",
 position: isSticky ? 'fixed' : 'relative', top: isSticky ? ' 10px 0' : '0', width: '100%' }}>
                <SearchComponent />
            </div>

            {/* <p className="px-3" style={{ color: "black",backgroundColor:"#faedcd" }}>EXPLORE</p> */}
            <div><Offer /></div>

            <div><Home /></div>

            <div className="mx-5">
                <p>Recommended..</p>
                <ToastContainer />
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {filteredProducts.map((product) => {
                        const currentTime = getCurrentISTTime();
                        const isAvailable = currentTime >= product.openTime && currentTime < product.closeTime;

                        return (
                            <div key={product._id} style={{
                                flex: '1 1 21%', margin: '10px', backgroundColor: hoveredCard === product._id ? '#f7ede2' : 'white',
                                borderRadius: '8px', minWidth: '250px', maxWidth: '300px', transition: 'background-color 0.3s ease'
                            }}
                                onMouseEnter={() => setHoveredCard(product._id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <Link to={`/product/${product._id}`}>
                                <div  style={{ height: '200px', overflow: 'hidden', borderRadius: '20px' }}>
                                    <img src={product.imgSrc} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px 8px 0 0' }} />
                                </div>
                                </Link>
                                
                                <div style={{ textAlign: 'center', padding: '10px' }}>
                                    <h1 style={{ fontSize: '1.3em', color: 'black', fontWeight: '500' }}>{product.title}</h1>
                                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                    <p>{product.description}</p>
                                    <p style={{color:"green"}}>{product.rating}★</p>
                                    </div>
                                   
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        <button type="button" style={{ backgroundColor: "white", color: 'black' }}>Rs.{product.price}</button>
                                        {isAvailable ? (
                                            <button className="btn btn-outline-warning" onClick={() => handleAddToCart(product._id, product.title, product.price, 1, product.imgSrc)}>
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
            <Accordion />
        </>
    );
};

export default ShowProduct;



// import React from 'react';

// const UnderMaintenance = () => {
//   const containerStyle = {
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'center',
//     alignItems: 'center',
//     textAlign: 'center',
//     height: '100vh',
//     backgroundColor: '#f9f9f9',
//     color: '#333',
//     fontFamily: 'Arial, sans-serif',
//     padding: '20px',
//   };

//   const imageStyle = {
//     width: '80%',
//     maxWidth: '600px', // Ensure the image doesn't exceed this width
//     height: 'auto',
//     marginBottom: '20px',
//   };

//   const headingStyle = {
//     fontSize: '2.5rem',
//     fontWeight: 'bold',
//     marginBottom: '10px',
//   };

//   const paragraphStyle = {
//     fontSize: '1.2rem',
//     maxWidth: '500px',
//   };

//   return (
//     <div style={containerStyle}>
//       <img 
//         src="https://www.blackboxdesign.com.au/wp-content/uploads/2022/03/Website-Maintenance-Perth-and-Melbourne-scaled.jpeg" 
//         alt="Under Maintenance" 
//         style={imageStyle} 
//       />
//       <h1 style={headingStyle}>Under Maintenance</h1>
//       <p style={paragraphStyle}>
//       <p className="text-gray-700 text-base mb-4">
//   {/* We're coming back with <span className="text-red-600 font-semibold">exclusive offers</span>. <br />
//   Stay tuned with <strong className="text-yellow-600">BiteBox</strong>! <br /> */}
//   <br />
//   <span className="text-gray-800">
//   🔥 More <strong>food items</strong> and <strong>restaurants</strong> are being added! <br />
//   🛒 And yes, the option to order <strong>grocery items</strong> will be live very soon!
// </span>

// </p>

//       </p>
//     </div>
//   );
// };

// export default UnderMaintenance;


