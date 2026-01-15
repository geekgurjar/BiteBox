import { useContext, useState } from "react";
import AppContext from "../../context/AppContext.jsx";

const Tiffin = () => {
  const { tiffin, addToCart } = useContext(AppContext);
  const [modalProduct, setModalProduct] = useState(null);
  const [selectedDurations, setSelectedDurations] = useState({}); // Store selected duration for each product

  const handleOpenModal = (product) => {
    setModalProduct(product);
  };

  const handleCloseModal = () => {
    setModalProduct(null);
  };

  const handleDurationChange = (productId, duration) => {
    setSelectedDurations((prev) => ({
      ...prev,
      [productId]: duration,
    }));
  };

  const getPrice = (product) => {
    const duration = selectedDurations[product._id] || '6'; // Default to 6 days
    switch (duration) {
      case '6':
        return product.price1;
      case '15':
        return product.price2;
      case '30':
        return product.price3;
      default:
        return product.price1;
    }
  };

  return (
    <div className="bigcontainer d-flex justify-content-center align-items-center">
      <div className="row container" style={{ boxShadow: "0 0 50px #ccc", padding: "20px", background: "linear-gradient( #e9edc9 20%,#e9edc9 20%,#8ecae6 40%,#8ecae6 30%)" }}>
        {tiffin?.map((product, index) => (
          <div
            key={product._id}
            className="item11 my-3 mx-2 col-md-4 d-flex justify-content-center align-items-center"
            style={{
              width: "100%",
              maxWidth: "300px",
              margin: "10px",
              transition: "transform 0.3s",
              border: "1px solid #ddd",
              borderRadius: "8px",
              overflow: "hidden",
              backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#e9ecef',
            }}
          >
            <div className="product-card-tiffin" style={{ padding: "20px", textAlign: "center" }}>
              <h2 className="product-title-tiffin" style={{ fontSize: "1.2em", marginBottom: "10px" }}>{product?.title}</h2>
              <div className="duration-selection" style={{ marginBottom: "10px" }}>
                <label>
                  <input
                    type="radio"
                    value="6"
                    checked={selectedDurations[product._id] === '6'}
                    onChange={() => handleDurationChange(product._id, '6')}
                  />
                  6 Days
                </label>
                <label>
                  <input
                    type="radio"
                    value="15"
                    checked={selectedDurations[product._id] === '15'}
                    onChange={() => handleDurationChange(product._id, '15')}
                  />
                  15 Days
                </label>
                <label>
                  <input
                    type="radio"
                    value="30"
                    checked={selectedDurations[product._id] === '30'}
                    onChange={() => handleDurationChange(product._id, '30')}
                  />
                  1 Month
                </label>
              </div>
              <p className="price-tiffin" style={{ fontSize: "1.1em", marginBottom: "10px" }}>Rs.{getPrice(product)}</p>
              <button
                className="btn btn-outline-warning"
                onClick={() => addToCart(product?._id, product?.title, getPrice(product), 1, "Tiffin", product?.imgSrc)}
                style={{
                  padding: "10px 15px",
                  fontSize: "1em",
                  marginBottom: "10px"
                }}
              >
                ADD TO CART
              </button>
              <button
                className="more-details-tiffin"
                onClick={() => handleOpenModal(product)}
                style={{
                  padding: "10px 15px",
                  fontSize: "1em",
                  marginBottom: "10px"
                }}
              >
                More Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalProduct && (
        <div className="modal" style={modalStyles}>
          <div className="modal-content" style={modalContentStyles}>
            <span onClick={handleCloseModal} style={closeButtonStyles}>&times;</span>
            <h2>{modalProduct.title}</h2>
            <p>{modalProduct.description}</p>
            <p>Price: Rs.{getPrice(modalProduct)}</p>
            <button onClick={handleCloseModal} style={closeButtonStyle}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline styles for the modal
const modalStyles = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};

const modalContentStyles = {
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  maxWidth: '600px',
  width: '90%',
  textAlign: 'center',
  position: 'relative',
};

const closeButtonStyles = {
  position: 'absolute',
  top: '10px',
  right: '20px',
  fontSize: '24px',
  cursor: 'pointer',
  color: '#000',
};

const closeButtonStyle = {
  marginTop: '20px',
  padding: '10px 15px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
};

// Export the component
export default Tiffin;
