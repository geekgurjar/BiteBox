import  { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link,useParams } from "react-router-dom";
import Rating from "@mui/material/Rating";

const SearchProduct = () => {
  const { products,addToCart } = useContext(AppContext);
  const [searchProduct, setSearchProduct] = useState([]);

  const {term}  =useParams();
    console.log(useParams(  ))
  useEffect(() => {
    setSearchProduct(
      products.filter(
        (data) => data?.title?.toLowerCase().includes(term?.toLowerCase())
      )
    );
  }, [term, products]);

  return (
    <>
      <div className="container text-center my-5">
        
        <h1 style={{ color: "red" }}>Result...</h1>
      </div>
      <div className="container text-center my-5">
        <h1 style={{ color: "#14213d" }}>Related Foods ...</h1>
      </div>
      <div className="container  d-flex justify-content-center align-items-center">
        <div className="row container ">
          {searchProduct?.map((product) => (
            <div
              key={product._id}
              className="my-3 mx-2 col-md-4 d-flex justify-content-center align-items-center"
              style={{ width: "300px" }}
            >
              <div
                to={`/product/${product._id}`}
                className="card bg-transparent h-100"
                style={{ width: "300px" }}
              >
                <Link
                  to={`/product/${product._id}`}
                  className="d-flex justify-content-center align-items-center p-1"
                >
                  <img
                    src={product.imgSrc}
                    className="card-img-top"
                    alt="..."
                    style={{
                      width: "300px",
                      height: "150px",
                      border: "2px solid black",
                      borderRadius: "10px",
                    }}
                  />
                </Link>

                <div className="card-body">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <h5 className="card-title">{product.title}</h5>
                    <p
                      style={{
                        backgroundColor: "green",
                        color: "white",
                        borderRadius: "10%",
                        padding: "1px",
                      }}
                    >
                      {product.rating}☆
                    </p>
                    {/* <Rating name="half-rating" defaultValue={product.rating} precision={0.5} readOnly/> */}
                  </div>
                  <p>{product.description}</p>
                  <Rating
                    name="half-rating"
                    defaultValue={product.rating}
                    precision={0.5}
                    readOnly
                  />
                  <p>⏰{product.cooktime}min</p>
                  <p>{product.distance}KM</p>
                  <a href="#" className="btn btn-primary mx-3">
                    ₹{product.price}
                  </a>
                  <a onClick={()=>addToCart(product?._Id,product?.title,product?.price,1,product?.imgSrc)}  className="btn btn-outline-warning">
                    ADD To CART
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SearchProduct;
