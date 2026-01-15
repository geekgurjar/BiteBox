// import React, { useState, useEffect } from 'react';

// const EditProductbikanerPage = () => {
//   const [products, setProducts] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch('https://api.bitebox.site/api/product/bikaner/all');
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setProducts(data);
//         } else if (data && Array.isArray(data.products)) {
//           setProducts(data.products);
//         } else {
//           console.error('Invalid data format:', data);
//         }
//       } catch (error) {
//         console.error('Error fetching products:', error);
//       }
//     };
//     fetchProducts();
//   }, []);

//   const showToast = (message) => {
//     setToastMessage(message);
//     setTimeout(() => setToastMessage(''), 3000);
//   };

//   const handleEditClick = (product) => {
//     setSelectedProduct(product);
//   };

//   const handleSave = async () => {
//     setLoading(true);
//     const productId = selectedProduct._id || selectedProduct.id;
//     if (!productId) {
//       showToast('Product ID missing. Cannot update.');
//       setLoading(false);
//       return;
//     }
//     try {
//       const response = await fetch(`https://api.bitebox.site/api/product/bikaner/${productId}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(selectedProduct),
//       });
//       const result = await response.json();
//       if (response.ok) {
//         const updatedProducts = products.map((p) =>
//           (p._id === productId || p.id === productId) ? selectedProduct : p
//         );
//         setProducts(updatedProducts);
//         showToast('Product updated successfully!');
//         setSelectedProduct(null);
//       } else {
//         showToast(result.message || 'Failed to update product.');
//       }
//     } catch (error) {
//       console.error('Error during product update:', error);
//       showToast('Something went wrong while updating the product.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (field, value) => {
//     setSelectedProduct((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div style={styles.foodDetailContainer}>

// <div style={{
//   display: "flex",
//   justifyContent: "center",
//   padding: "20px 0"
// }}>
//   <Link to="/addbikanerfood" style={{
//     display: "inline-block",
//     padding: "12px 20px",
//     backgroundColor: "#facc15",
//     color: "#1f2937",
//     textDecoration: "none",
//     fontSize: "18px",
//     fontWeight: "bold",
//     borderRadius: "8px",
//     boxShadow: "0 3px 8px rgba(0, 0, 0, 0.2)",
//     transition: "background-color 0.2s, transform 0.1s",
//   }}
//     onMouseEnter={(e) => e.target.style.backgroundColor = "#eab308"}
//     onMouseLeave={(e) => e.target.style.backgroundColor = "#facc15"}
//   >
//     ➕ Add Bikaner Food
//   </Link>
// </div>

//       <div style={styles.foodItemsGrid}>
//         {products.map((product) => (
//           <div key={product.id || product._id} style={styles.foodItem}>
//             <div style={styles.foodItemImage}>
//               <img src={product.imgSrc} alt={product.title} style={styles.foodImage} />
//             </div>
//             <div style={styles.foodItemDetails}>
//               <h3 style={styles.foodItemTitle}>{product.title}</h3>
//               <p style={styles.foodItemPrice}>{product.price} INR</p>
//             </div>
//             <button style={styles.editButton} onClick={() => handleEditClick(product)}>✏️</button>
//           </div>
//         ))}
//       </div>

//       {selectedProduct && (
//         <div style={styles.modalOverlay}>
//           <div style={styles.modalContent}>
//             <div style={styles.modalBody}>
//               <h2 style={{ marginBottom: '10px' }}>Edit Product</h2>
//               <div style={styles.inputGroup}>
//                 <label>Product ID (readonly)</label>
//                 <input
//                   type="text"
//                   value={selectedProduct.id || selectedProduct._id || ''}
//                   disabled
//                   style={{ ...styles.input, backgroundColor: '#f3f4f6', cursor: 'not-allowed' }}
//                 />
//               </div>
//               {['title', 'description', 'price', 'rating', 'distance', 'cooktime', 'category', 'qty', 'openTime', 'closeTime', 'imgSrc'].map((field) => (
//                 <div style={styles.inputGroup} key={field}>
//                   <label>{field}</label>
//                   <input
//                     type={['price', 'rating', 'distance', 'cooktime', 'qty'].includes(field) ? 'number' : 'text'}
//                     value={selectedProduct[field] || ''}
//                     onChange={(e) =>
//                       handleInputChange(field, ['price', 'rating', 'distance', 'cooktime', 'qty'].includes(field) ? Number(e.target.value) : e.target.value)
//                     }
//                     style={styles.input}
//                   />
//                 </div>
//               ))}
//             </div>

//             <div style={styles.modalButtons}>
//               <button onClick={handleSave} style={styles.saveButton} disabled={loading}>
//                 {loading ? 'Saving...' : 'Save'}
//               </button>
//               <button onClick={() => setSelectedProduct(null)} style={styles.cancelButton}>
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {toastMessage && <div style={styles.toast}>{toastMessage}</div>}
//     </div>
//   );
// };

// const styles = {
//   foodDetailContainer: {
//     padding: '20px', backgroundColor: '#fffbea', minHeight: '100vh',
//   },
//   foodItemsGrid: {
//     display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', justifyContent: 'center',
//   },
//   foodItem: {
//     backgroundColor: '#ffe4e6', border: '2px solid #facc15', borderRadius: '10px', boxShadow: '0 3px 10px rgba(0, 0, 0, 0.15)', padding: '15px', position: 'relative', display: 'flex', alignItems: 'center', gap: '12px',
//   },
//   foodItemImage: {
//     height: '50px', width: '50px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0,
//   },
//   foodImage: {
//     width: '100%', height: '100%', objectFit: 'cover',
//   },
//   foodItemDetails: {
//     flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
//   },
//   foodItemTitle: {
//     fontSize: '16px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#1f2937',
//   },
//   foodItemPrice: {
//     fontSize: '14px', color: '#374151', margin: 0,
//   },
//   editButton: {
//     position: 'absolute', top: '10px', right: '10px', backgroundColor: '#facc15', border: 'none', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px',
//   },
//   modalOverlay: {
//     position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 999,
//   },
//   modalContent: {
//     backgroundColor: '#fff', borderRadius: '10px', width: '90%', maxWidth: '400px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', position: 'relative',
//   },
//   modalBody: {
//     padding: '16px', overflowY: 'auto', flex: 1,
//   },
//   inputGroup: {
//     marginBottom: '10px', display: 'flex', flexDirection: 'column', fontSize: '14px',
//   },
//   input: {
//     padding: '6px 8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px',
//   },
//   modalButtons: {
//     display: 'flex', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid #ddd', backgroundColor: '#f9fafb',
//     position: 'sticky', bottom: 0,
//   },
//   saveButton: {
//     backgroundColor: '#22c55e', color: '#fff', padding: '8px 14px', fontSize: '14px', border: 'none', borderRadius: '5px', cursor: 'pointer',
//   },
//   cancelButton: {
//     backgroundColor: '#ef4444', color: '#fff', padding: '8px 14px', fontSize: '14px', border: 'none', borderRadius: '5px', cursor: 'pointer',
//   },
//   toast: {
//     position: 'fixed', bottom: '20px', right: '20px', backgroundColor: '#16a34a', color: '#fff', padding: '12px 20px', borderRadius: '6px', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(0,0,0,0.2)', zIndex: 9999,
//   },
// };

// export default EditProductbikanerPage;
