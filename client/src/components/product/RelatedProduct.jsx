import { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const RelatedProduct = ({ category, hotelname }) => {
  const { products, addToCart } = useContext(AppContext);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setRelatedProducts(
      products.filter(
        (data) =>
          data?.category?.toUpperCase() === category?.toUpperCase() ||
          data?.hotelname?.toUpperCase() === hotelname?.toUpperCase()
      )
    );
  }, [category, hotelname, products]);

  return (
    <div className="container-fluid mt-5">
      <h2 className="text-center mb-4" style={{ color: "#14213d" }}>
        Related Foods
      </h2>

      <div className="row justify-content-center">
        {relatedProducts?.map((product) => (
          <div key={product._id} className="col-6 col-sm-4 col-md-3 col-lg-2 p-2">
            <div className="card shadow-sm p-2 bg-white rounded" style={{ height: "100%" }}>
              <Link to={`/product/${product._id}`} className="text-decoration-none">
                <img
                  src={product.imgSrc}
                  className="img-fluid rounded"
                  alt={product.title}
                  style={{ width: "100%", height: "120px", objectFit: "cover" }}
                />
              </Link>

              <div className="card-body p-2">
                <h6 className="text-dark text-truncate">{product.title}</h6>
                <p className="text-muted small text-truncate">{product.description}</p>

                {/* Price aur Button ek line me close kar diye */}
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-danger fw-bold">₹{product.price}</span>
                  <button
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
                    className="btn btn-sm btn-outline-warning mx-2 my-2"
                  >
                    Add 
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProduct;
