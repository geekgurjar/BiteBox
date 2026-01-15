import { useContext, useEffect, useState } from 'react';
import './MealPlanner.css'; // Import your CSS file
import AppContext from '../context/AppContext';
import axios from 'axios';
import './table3.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

const MealPlanner = () => {
  const { userMeal, addToCart, token, isAuthenticated } = useContext(AppContext);

  const [meals, setMeals] = useState({
    monday: { breakfast: '', lunch: '', dinner: '' },
    tuesday: { breakfast: '', lunch: '', dinner: '' },
    wednesday: { breakfast: '', lunch: '', dinner: '' },
    thursday: { breakfast: '', lunch: '', dinner: '' },
    friday: { breakfast: '', lunch: '', dinner: '' },
    saturday: { breakfast: '', lunch: '', dinner: '' },
    sunday: { breakfast: '', lunch: '', dinner: '' },
  });

  const [mealPrices, setMealPrices] = useState({
    "Aalu-paratha,Tea": 50,
    "Poha,Tea": 30,
    "Puri-Sabji": 40,
    "Pasta,Tea": 60,
    "Plain Paratha and sabji": 50,
    "Macroni,Tea": 55,
    "Roti(4),Sabji": 45,
    "Aalu-paratha+chole+raita": 80,
    "Chole+Bhautre": 70,
    "Chawal+daal+sabji+salad": 75,
    "Chawal+rajma+salad": 75,
    "Chicken+Rice": 120,
    "Egg-curry+rice": 100,
    "Puri+sabji+raita": 70,
    "Veg-biryani+raita": 95,
    "Jeera-rice+chole": 80,
    "Rice+daal+tawaroti": 80,
    "Chicken curry+tawaroti": 140,
    "Kadai paneer+rice+roti": 130,
    "Egg curry+rice+roti": 110,
    "Matar paneer+rice+roti": 120,
  });

  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const url = "https://api.bitebox.site/api";
  const [meal, setMeal] = useState([]);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const response = await axios.get(`${url}/custom/get`, {
          headers: {
            "Content-Type": "Application/json",
            Auth: token,
          },
          withCredentials: true,
        });
        setMeal(response.data.userMeal);
      } catch (error) {
        console.error("Error fetching meals:", error);
      }
    };
    fetchMeal();
  }, [token]);

  useEffect(() => {
    const savedMeals = JSON.parse(localStorage.getItem('meals'));
    if (savedMeals) {
      setMeals(savedMeals);
      setIsFormSubmitted(true); // Set to true if meals exist in localStorage
      calculateTotal(savedMeals);
    }
  }, []);

  const calculateTotal = (meals) => {
    let total = 0;
    Object.values(meals).forEach(day => {
      Object.values(day).forEach(mealName => {
        if (mealPrices[mealName]) {
          total += mealPrices[mealName];
        }
      });
    });
    setTotalPrice(total);
  };

  const handleMealChange = (day, mealType, value) => {
    setMeals(prevMeals => ({
      ...prevMeals,
      [day]: {
        ...prevMeals[day],
        [mealType]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await userMeal(
      meals.monday,
      meals.tuesday,
      meals.wed,
      meals.thu,
      meals.fri,
      meals.sat,
      meals.sun
    );

    if (result.success) {
      alert("If you want to purchase your customized meal, go to the cart.");
      localStorage.setItem('meals', JSON.stringify(meals)); // Save meals to localStorage
      setIsFormSubmitted(true); // Set form submitted state to true
      calculateTotal(meals); // Calculate total price
    }
  };

  const handleDelete = () => {
    localStorage.removeItem('meals'); // Clear meals from localStorage
    setMeals({
      monday: { breakfast: '', lunch: '', dinner: '' },
      tuesday: { breakfast: '', lunch: '', dinner: '' },
      wednesday: { breakfast: '', lunch: '', dinner: '' },
      thursday: { breakfast: '', lunch: '', dinner: '' },
      friday: { breakfast: '', lunch: '', dinner: '' },
      saturday: { breakfast: '', lunch: '', dinner: '' },
      sunday: { breakfast: '', lunch: '', dinner: '' },
    });
    setIsFormSubmitted(false); // Show the form again
    setTotalPrice(0); // Reset total price
  };

  return (
    <>
      {!isAuthenticated && (
        <h1 style={{ color: "Pink", textAlign: "center" }}>Login First</h1>
      )}

      {isAuthenticated && (
        <>
          <h2>Weekly Meal Planner</h2>
          <h2>If you have already customized your meal and added to the cart, see the cart section</h2>
          
          {isFormSubmitted ? (
            <>
              <div style={{ textAlign: "center" }}>
                <button onClick={() => addToCart("60d5f4840c7b8f4c88d8e8e1", "Customized menu", totalPrice, 1, "tiffin", "https://img.freepik.com/free-vector/modern-restaurant-menu-fast-food_52683-48982.jpg")}>Add to Cart</button>
                <p style={{ textAlign: "center", color: "black" }}>Total Cost = Rs. {totalPrice}</p>
              </div>

              <div className="table-container-meal mx-5">
                <table>
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Breakfast</th>
                      <th>Lunch</th>
                      <th>Dinner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.keys(meals).map(day => (
                      <tr key={day}>
                        <td>{day.charAt(0).toUpperCase() + day.slice(1)}</td>
                        <td>{meals[day].breakfast || 'N/A'}</td>
                        <td>{meals[day].lunch || 'N/A'}</td>
                        <td>{meals[day].dinner || 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="button-container">
                <button onClick={handleDelete} className="delete-button">
                  <FontAwesomeIcon icon={faTrash} /> Delete
                </button>
              </div>
            </>
          ) : (
            <div className='main-menu'>
              <div className="form-container">
                <form onSubmit={handleSubmit}>
                  {Object.keys(meals).map((day) => (
                    <div className="day-row" key={day}>
                      <label>{day.charAt(0).toUpperCase() + day.slice(1)}</label>
                      <select
                        value={meals[day].breakfast}
                        onChange={(e) => handleMealChange(day, 'breakfast', e.target.value)}
                        required
                      >
                        <option value="" disabled>Select Breakfast</option>
                        {Object.keys(mealPrices).map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>

                      <select
                        value={meals[day].lunch}
                        onChange={(e) => handleMealChange(day, 'lunch', e.target.value)}
                        required
                      >
                        <option value="" disabled>Select Lunch</option>
                        {Object.keys(mealPrices).map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>

                      <select
                        value={meals[day].dinner}
                        onChange={(e) => handleMealChange(day, 'dinner', e.target.value)}
                        required
                      >
                        <option value="" disabled>Select Dinner</option>
                        {Object.keys(mealPrices).map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                  <button type="submit">Submit Meals</button>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default MealPlanner;
