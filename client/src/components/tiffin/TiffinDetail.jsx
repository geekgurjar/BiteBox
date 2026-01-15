import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
// import RelatedProduct from "./RelatedProduct";

import "../product/footer.css";
import AppContext from "../../context/AppContext";

const TiffinDetail = () => {
  const { id } = useParams();
 console.log(id);
  const { addToCart } = useContext(AppContext);

  const url = "https://api.bitebox.site/api";
  const [tiffins, settiffins] = useState();

  useEffect(() => {
    const fetchProduct = async () => {
      const api = await axios.get(`${url}/product/tiffin/${id}`, {
        headers: {
          "Content-Type": "Application/json",
        },
        withcredentials: true,
      });
      console.log(api);
      settiffins(api.data.product);
      console.log(id);
    };
    fetchProduct();
  }, [id]);


  const [isEnlarged, setIsEnlarged] = useState(false);

  const toggleSize = () => {
    setIsEnlarged(!isEnlarged);
  };

  return (
    <>
 <div>
      <p>{tiffins?.title}</p>
      <img
        src={tiffins?.imgSrc}
        alt="Christmas flood 1717"
        onClick={toggleSize}
        style={{
          width: isEnlarged ? '400px' : '152px', // Adjust the enlarged size as needed
          transition: 'width 0.3s ease', // Smooth transition
          cursor: 'pointer', // Change cursor to pointer
        }}
      />
    </div>
    <p>{tiffins?.description}</p>
    </>
  );
};

export default TiffinDetail;
