// import React, { useState } from 'react';
// import axios from 'axios';

// const AddProductBikanerPage = () => {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [price, setPrice] = useState('');
//   const [rating, setRating] = useState('');
//   const [distance, setDistance] = useState('');
//   const [cookTime, setCookTime] = useState('');
//   const [category, setCategory] = useState('');
//   const [qty, setQty] = useState('');
//   const [openTime, setOpenTime] = useState('');
//   const [closeTime, setCloseTime] = useState('');
//   const [imgSrc, setImgSrc] = useState('');

//   const handleAddProduct = async () => {
//     const newProduct = {
//       title,
//       description,
//       price,
//       rating,
//       distance,
//       cookTime,
//       category,
//       qty,
//       openTime,
//       closeTime,
//       imgSrc,
//     };

//     try {
//       const response = await axios.post('https://api.bitebox.site/api/product/bikaner/add', newProduct);
//       if (response.status === 200) {
//         alert('Product added successfully!');
//       } else {
//         alert('Failed to add product. Please try again.');
//       }
//     } catch (error) {
//       console.error('Error adding product:', error);
//       alert('Error adding product. Please check the console for details.');
//     }
//   };

//   return (
//     <div
//       style={{
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         height: '100vh',
//         background: 'linear-gradient(135deg, #1e293b, #334155)',
//         padding: '20px',
//       }}
//     >
//       <h1
//         style={{
//           fontSize: '32px',
//           fontWeight: 'bold',
//           color: '#facc15',
//           marginBottom: '40px',
//           textTransform: 'uppercase',
//         }}
//       >
//         Add Product
//       </h1>

//       <input
//         type="text"
//         placeholder="Title"
//         style={inputStyle}
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <textarea
//         placeholder="Description"
//         style={inputStyle}
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Price"
//         style={inputStyle}
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Rating"
//         style={inputStyle}
//         value={rating}
//         onChange={(e) => setRating(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Distance"
//         style={inputStyle}
//         value={distance}
//         onChange={(e) => setDistance(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Cook Time"
//         style={inputStyle}
//         value={cookTime}
//         onChange={(e) => setCookTime(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Category"
//         style={inputStyle}
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Quantity"
//         style={inputStyle}
//         value={qty}
//         onChange={(e) => setQty(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Open Time (e.g., 15:00)"
//         style={inputStyle}
//         value={openTime}
//         onChange={(e) => setOpenTime(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Close Time (e.g., 17:00)"
//         style={inputStyle}
//         value={closeTime}
//         onChange={(e) => setCloseTime(e.target.value)}
//       />
//       <input
//         type="text"
//         placeholder="Image Source URL"
//         style={inputStyle}
//         value={imgSrc}
//         onChange={(e) => setImgSrc(e.target.value)}
//       />

//       <button
//         onClick={handleAddProduct}
//         style={{
//           width: '250px',
//           padding: '14px',
//           background: '#facc15',
//           color: '#1e293b',
//           fontSize: '16px',
//           fontWeight: 'bold',
//           borderRadius: '8px',
//           cursor: 'pointer',
//           marginTop: '20px',
//         }}
//       >
//         Add Product
//       </button>
//     </div>
//   );
// };

// const inputStyle = {
//   width: '300px',
//   padding: '12px',
//   borderRadius: '8px',
//   background: '#475569',
//   color: 'white',
//   fontSize: '16px',
//   marginBottom: '10px',
//   border: '1px solid #fff',
// };

// export default AddProductBikanerPage;
