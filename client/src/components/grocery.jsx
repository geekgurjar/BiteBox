import { useState, useEffect, useContext } from "react";
import axios from "axios";
import AppContext from "../context/AppContext";

const Grocery = () => {
  const { addToCart } = useContext(AppContext);
  const url = "https://api.bitebox.site/api";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${url}/grocery/all`, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        setProducts(res.data.products);
      } catch (error) {
        console.error("Error fetching grocery items:", error);
      }
    };

    fetchProducts();
  }, []);

  const styles = {
    header: {
      textAlign: "center",
      padding: "20px",
      backgroundColor: "#ff5722",
      color: "white",
      fontSize: "28px",
      fontWeight: "bold",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      borderBottomLeftRadius: "20px",
      borderBottomRightRadius: "20px",
      letterSpacing: "1px",
    },
    container: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
      gap: "15px",
      padding: "20px",
    },
    card: {
      backgroundColor: "#fff",
      padding: "10px",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      textAlign: "center",
      transition: "transform 0.3s",
    },
    image: {
      width: "100%",
      height: "130px",
      objectFit: "cover",
      borderRadius: "10px",
    },
    title: {
      fontSize: "15px",
      fontWeight: "bold",
      margin: "10px 0 5px",
      color: "#d9534f",
    },
    price: {
      fontSize: "13px",
      marginBottom: "10px",
    },
    button: {
      padding: "8px",
      backgroundColor: "#f0ad4e",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "13px",
    },
  };

  return (
    <>
      <div style={styles.header}>🛒 Grocery Items</div>

      <div style={styles.container}>
        {products.map((product) => (
          <div key={product._id} style={styles.card}>
            <img src={product.imgSrc} alt={product.title} style={styles.image} />
            <div style={styles.title}>{product.title}</div>
            <div style={styles.price}>₹{product.price}</div>
            <button
              style={styles.button}
              onClick={() =>
                addToCart(
                  product._id,
                  product.title,
                  product.price,
                  1,
                  product.hotelname,
                  product.imgSrc
                )
              }
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Grocery;
