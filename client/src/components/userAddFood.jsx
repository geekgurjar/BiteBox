import  { useContext, useState } from 'react';
import AppContext from '../context/AppContext';

const FoodRequestForm = () => {
  const [formFood, setFormFood] = useState({
    food1: '',
    food2: '',
    food3: '',
    food4: '',
    hotelName: '',
    price: '',
    suggestion: '',
  });

  const {  addFoodByUser,isAuthenticated } = useContext(AppContext);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormFood({ ...formFood, [name]: value });
  };
  const { food1,food2,food3,food4,hotelName,price,suggestion } =
  formFood;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await addFoodByUser(
        food1,
        food2,
        food3, 
        food4, 
        hotelName, 
        price,
        suggestion, 
        
      );
    setTimeout(() => {
      // Log form data to the console
      console.log("food added ",result)
      
      // Simulate API call
      setLoading(false);
      setSubmitted(true);
    }, 2000); // Simulate a delay for the submission
  };

  return (

    <>
  {!isAuthenticated && (
    <>
    <h1 style={{ color: "Pink", textAlign: "center" }}>Login First</h1>
    </>
  )}

    <>
    {isAuthenticated && (
       <div style={styles.container}>
       {!submitted ? (
         <form onSubmit={handleSubmit} style={styles.form}>
           <p style={styles.title}>Suggest me your dish </p>
           <input
             type="text"
             name="food1"
             placeholder="Dish Name*"
             value={formFood.food1}
             onChange={handleChange}
             style={styles.input}
             required
           />
           <input
             type="text"
             name="food2"
             placeholder="Dish Name"
             value={formFood.food2}
             onChange={handleChange}
             style={styles.input}
             
           />
           <input
             type="text"
             name="food3"
            placeholder="Dish Name"
             value={formFood.food3}
             onChange={handleChange}
             style={styles.input}
            
           />
           <input
             type="text"
             name="food4"
            placeholder="Dish Name"
             value={formFood.food4}
             onChange={handleChange}
             style={styles.input}
             
           />
           <input
             type="text"
             name="hotelName"
             placeholder="Hotel Name"
             value={formFood.hotelName}
             onChange={handleChange}
             style={styles.input}
            
           />
           <input
             type="number"
             name="price"
             placeholder="Expected Price"
             value={formFood.price}
             onChange={handleChange}
             style={styles.input}
             
           />
           <textarea
             name="suggestion"
             placeholder="Suggestions*"
             value={formFood.suggestion}
             onChange={handleChange}
             style={styles.textarea}
             required
           />
           <button type="submit" style={styles.button}>
             {loading ? (
               <span style={styles.loadingIcon}>🔄</span>
             ) : (
               'Submit'
             )}
           </button>
         </form>
       ) : (
         <div style={styles.message}>
           <h2 style={styles.messageText}>Your request has been submitted!</h2>
         </div>
       )}
     </div>
    )}
   </>
    </>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    maxWidth: '500px',
    margin: '0 auto',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    backgroundColor: '#fff',
    transition: '0.3s',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
  },
  input: {
    padding: '12px',
    margin: '10px 0',
    border: '2px solid #e0e0e0',
    borderRadius: '5px',
    fontSize: '16px',
    width: '100%',
    boxSizing: 'border-box',
    transition: '0.3s',
  },
  textarea: {
    padding: '12px',
    margin: '10px 0',
    border: '2px solid #e0e0e0',
    borderRadius: '5px',
    fontSize: '16px',
    width: '100%',
    boxSizing: 'border-box',
    resize: 'vertical',
    transition: '0.3s',
  },
  button: {
    padding: '12px',
    margin: '10px 0',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#28a745',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
    transition: '0.3s',
    position: 'relative',
  },
  loadingIcon: {
    marginRight: '8px',
    display: 'inline-block',
    animation: 'spin 1s linear infinite',
  },
  message: {
    textAlign: 'center',
    color: '#4caf50',
    fontWeight: 'bold',
    animation: 'fadeIn 1s ease-in-out',
  },
  messageText: {
    animation: 'bounce 1s infinite',
  },
};

// Keyframes for animations
const stylesAnimation = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}
`;

// Adding keyframes to the document
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = stylesAnimation;
document.head.appendChild(styleSheet);

export default FoodRequestForm;
