import React, { useState, useEffect } from 'react';
import { Mic } from 'lucide-react';

const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [milanFound, setMilanFound] = useState(false);
  const [bikanerFound, setBikanerFound] = useState(false);
  const [chineesFound, setChineesFound] = useState(false);
  const [mealOptionFound, setMealOptionFound] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [placeholder, setPlaceholder] = useState('Search dishes...');

  // Dishes for different categories
  const milanDishes = ["Paneer Butter Masala", "Biryani", "Dal Makhani", "Chole Bhature", "Rajma Rice", "Fried Rice", "Golgappe", "Dahi Balla", "Rajkachori", "Kadhi Rice"];
  const bikanerDishes = ["Baby Corn Pizza", "Paneer Pizza", "Sweet Corn Paneer Pizza", "Mix Veg Pizza", "Onion Capsicum Pizza", "Tandoori Pizza", "Chilli Garlic Pizza", "Cheese Pizza", "Pineapple Pizza", "Premium Pizza"];
  const chineesDishes = ["Grilled Sandwich", "Grill Burger", "Double Patty Burger", "Cheese Grill Burger", "Paani Poori", "Golgappa", "Noodles", "Veg Sandwich", "Veg Burger", "Paneer Tikki Burger", "White Sauce Pasta"];
  const mealOptionDishes = ["Paneer Paratha", "Aalu Paratha", "Pyaz Paratha", "Rajma Rice", "Chole Rice", "Chole Kulche", "Chole Bhature"];

  // Placeholder cycling text
  const placeholders = [" Chole Bhature", "Paani Poori", "Samosa", "Paratha", "Paneer", "Biryani", "Paneer Paratha", "Burger", "Sandwich", "Pizza"];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setPlaceholder(placeholders[index]);
      index = (index + 1) % placeholders.length;
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Function to check if a search term matches any dish
  const checkMatch = (term, dishes) => dishes.some(dish => dish.toLowerCase().includes(term));

  // Handle text search
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    setMilanFound(checkMatch(term, milanDishes));
    setBikanerFound(checkMatch(term, bikanerDishes));
    setChineesFound(checkMatch(term, chineesDishes));
    setMealOptionFound(checkMatch(term, mealOptionDishes));
  };

  // Voice recognition function
  const startListening = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript.toLowerCase());
      handleSearch({ target: { value: transcript } });
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleSearch}
          style={styles.searchInput}
        />
        <button onClick={startListening} style={styles.micButton}>
          <Mic size={24} color={isListening ? "#ff4d4d" : "#007bff"} />
        </button>
      </div>

      {searchTerm && (
        <div style={styles.resultsContainer}>
          {milanFound && <a href={`/milan/product?search=${searchTerm}`} style={styles.link}>Found in Milan</a>}
          {bikanerFound && <a href={`/Pizza/product?search=${searchTerm}`} style={styles.link}>Found in Pizza Live</a>}
          {chineesFound && <a href={`/chinees/product?search=${searchTerm}`} style={styles.link}>Found in Chinees</a>}
          {mealOptionFound && <a href={`/meal/option?search=${searchTerm}`} style={styles.link}>Found in Meal Option</a>}
          {!milanFound && !bikanerFound && !chineesFound && !mealOptionFound && (
            <p style={styles.noResult}>No results found.</p>
          )}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '5px',
    maxWidth: '600px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
    // background: "linear-gradient(to right, rgb(233, 233, 14), rgb(157, 30, 30))",
    textAlign: 'center',
    zIndex: 1000, // Ensures it stays above other elements
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    border: '2px solid #007bff',
    borderRadius: '30px',
    overflow: 'hidden',
    boxShadow: '0 4px 10px rgba(0, 123, 255, 0.1)',
    position: 'relative',
    backgroundColor: '#fff',
  },
  searchInput: {
    flex: 1,
    padding: '10px',
    fontSize: '18px',
    border: 'none',
    outline: 'none',
    color:'green',
    backgroundColor: 'transparent',
    fontWeight: '500',
    "::placeholder": {
      color: 'red', // Green placeholder color
    }
  },
  micButton: {
    background: 'transparent',
    border: 'none',
    padding: '10px',
    cursor: 'pointer',
  },
  resultsContainer: {
    marginTop: '20px',
    padding: '10px',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    textAlign: 'left',
  },
  link: {
    display: 'block',
    padding: '8px',
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
    transition: 'color 0.3s ease',
  },
  noResult: {
    padding: '10px',
    color: '#ff4d4d',
    fontWeight: 'bold',
  },
};

export default SearchComponent;
