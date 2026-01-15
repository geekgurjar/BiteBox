import React, { useState } from 'react';

const foodItems = [
  { name: 'Lassi', price: 50 },
  { name: 'Chach', price: 30 },
  { name: 'Butter', price: 20 },
];

const FoodSelector = () => {
  const [selectedItems, setSelectedItems] = useState([]);

  const handleCheckboxChange = (item) => {
    if (selectedItems.includes(item.name)) {
      setSelectedItems(selectedItems.filter(i => i !== item.name));
    } else {
      setSelectedItems([...selectedItems, item.name]);
    }
  };

  const calculateTotalPrice = () => {
    return selectedItems.reduce((total, item) => {
      const foodItem = foodItems.find(i => i.name === item);
      return total + (foodItem ? foodItem.price : 0);
    }, 0);
  };

  return (
    <div>
      <h1>Select Your Food Items</h1>
      {foodItems.map(item => (
        <div key={item.name}>
          <label>
            <input
              type="checkbox"
              checked={selectedItems.includes(item.name)}
              onChange={() => handleCheckboxChange(item)}
            />
            {item.name} - ${item.price}
          </label>
        </div>
      ))}
      <h2>Total Price:{calculateTotalPrice()}</h2>
    </div>
  );
};

export default FoodSelector;
