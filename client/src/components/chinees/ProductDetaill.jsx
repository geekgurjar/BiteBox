import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import RelatedProduct from "./RelatedProduct";
import AppContext from "../../context/AppContext";
// import "./footer.css";

const ProductDetailC = () => {
  const { id } = useParams();
  const { addToCart } = useContext(AppContext);
  const url = "https://api.bitebox.site/api";
  const [product, setProduct] = useState();
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const api = await axios.get(`${url}/product/chinees/${id}`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withCredentials: true,
      });
      setProduct(api.data.product);
    
    };
    fetchProduct();

    // 4 seconds ke baad video hatane ka timer
    const timer = setTimeout(() => {
      setShowVideo(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [id]);

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "10px",
      backgroundColor: "#fff",
      position: "relative",
    },
    box: {
      display: "flex",
      flexDirection: window.innerWidth > 600 ? "row" : "column",
      backgroundColor: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "80%",
      maxWidth: "400px",
      textAlign: "center",
      alignItems: "center",
      filter: showVideo ? "blur(5px)" : "none",
    },
    imageContainer: {
      flex: window.innerWidth > 600 ? "1" : "none",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    image: {
      maxWidth: "80%",
      height: "10%",
      borderRadius: "10px",
    },
    details: {
      flex: "1",
      marginTop: window.innerWidth > 600 ? "0" : "15px",
    },
    title: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#d9534f",
    },
    price: {
      fontSize: "16px",
      fontWeight: "bold",
      marginTop: "5px",
    },
    buttons: {
      marginTop: "10px",
    },
    button: {
      padding: "10px 15px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      width: "100%",
      marginTop: "10px",
      fontSize: "14px",
      fontWeight: "bold",
    },
    cartBtn: {
      backgroundColor: "#f0ad4e",
      color: "white",
      marginLeft: "10px",
    },
    infoBox: {
      display: "flex",
      justifyContent: "space-around",
      marginTop: "15px",
      padding: "10px",
      borderRadius: "10px",
      background: "linear-gradient(to right, orange, white)",
      fontSize: "14px",
      fontWeight: "bold",
      marginLeft: "10px",
    },
    zomatoPrice: {
      backgroundColor: "red",
      color: "white",
      padding: "5px 10px",
      borderRadius: "5px",
    },
    swiggyPrice: {
      backgroundColor: "green",
      color: "white",
      padding: "5px 10px",
      borderRadius: "5px",
      marginLeft: "5px",
    },
    savingsText: {
      fontSize: "14px",
      fontWeight: "bold",
      color: "#0d1b2a",
      marginTop: "5px",
      textAlign: "center",
    },
    videoContainer: {
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      padding: "5px",
      zIndex: "999",
      display: showVideo ? "block" : "none",
      width: "250px", // size thoda chota kiya
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      zIndex: "998",
      display: showVideo ? "block" : "none",
    },
  };

  const savings =
    product?.cooktime && product?.distance
      ? Math.max(product?.cooktime - product?.price, product?.distance - product?.price)
      : 0;

  return (
    <div style={styles.container}>
      {showVideo && <div style={styles.overlay}></div>}
      
      {showVideo && (
  <div style={styles.videoContainer}>
    <video autoPlay muted width="250">
      <source src="/cong1.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <p style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "rgba(240, 239, 239, 0.6)", 
      color: "Green",
      padding: "10px 15px",
      borderRadius: "5px",
      fontSize: "16px",
      fontWeight: "bold",
      textAlign: "center",
    }}>
    Congrats  You save ₹{savings}
    </p>
  </div>
)}



      <div style={styles.box}>
        <div style={styles.imageContainer}>
          <img src={product?.imgSrc} alt={product?.title} style={styles.image} />
        </div>
        <div style={styles.details}>
          <h5 style={styles.title}>{product?.title}</h5>
          <p style={styles.price}>BiteBox Price ₹{product?.price}</p>

          {savings > 0 && (
            <p style={styles.savingsText}>Congrats 🎉 You're saving up to ₹{savings}</p>
          )}

          <button
            style={{ ...styles.button, ...styles.cartBtn }}
            onClick={() =>
              addToCart(
                product?._id,
                product?.title,
                product?.price,
                1,
                product?.hotelname,
                product?.imgSrc
              )
            }
          >
            Add to Cart
          </button>

          <div style={styles.infoBox}>
            <span style={styles.zomatoPrice}>avg. price Zomato ₹{product?.cooktime}</span>
            <span style={styles.swiggyPrice}>avg. price Swiggy ₹{product?.distance}</span>
          </div>
        </div>
      </div>
      <RelatedProduct  hotelname={product?.hotelname} />
    </div>
  );
};

export default ProductDetailC;
