import { useState, useEffect, useContext } from 'react';
import AppContext from '../context/AppContext';

const menuItems = {
    pizza: [
        { name: "MixVeg", price: 105 },
        { name: "cornPaneer", price: 115 },
        { name: "paneer", price: 120 },
        { name: "onion", price: 105 },
        { name: "onlyChees", price: 105 },
        { name: "capsisum", price: 105 },
        { name: "cornOnion", price: 110 },
    ],
    burger: [
        { name: "aaluTikki", price: 59 },
        { name: "Veg", price: 59 },
        { name: "paneerTikki", price: 89 },
        { name: "spenishCorn", price: 70 },
    ],
    sandwich: [
        { name: "veg", price: 30 },
        { name: "roasted", price: 53 },
        { name: "soyapaneer", price: 35 },
    ],
    colddrink: [
        { name: "Cola", price: 20 },
        { name: "sprite", price: 20 },
        { name: "Limca", price: 20 },
    ],
};

const FoodSelector = () => {
    const [selections, setSelections] = useState({
        pizza: {},
        burger: {},
        sandwich: {},
        colddrink: {}
    });

    const [quantities, setQuantities] = useState({
        pizza: {},
        burger: {},
        sandwich: {},
        colddrink: {}
    });

    const [isDeleted, setIsDeleted] = useState(false);
    const { addToCart } = useContext(AppContext);

    useEffect(() => {
        const storedSelections = JSON.parse(localStorage.getItem('foodSelections')) || {};
        const storedQuantities = JSON.parse(localStorage.getItem('foodQuantities')) || {};
        setSelections(storedSelections);
        setQuantities(storedQuantities);
    }, []);

    useEffect(() => {
        localStorage.setItem('foodSelections', JSON.stringify(selections));
        localStorage.setItem('foodQuantities', JSON.stringify(quantities));
    }, [selections, quantities]);

    const handleSelectionChange = (item, index) => {
        setSelections(prev => ({
            ...prev,
            [item]: {
                ...prev[item],
                [index]: !prev[item][index]
            }
        }));
    };

    const handleQuantityChange = (item, index, value) => {
        setQuantities(prev => ({
            ...prev,
            [item]: {
                ...prev[item],
                [index]: value
            }
        }));
    };

    const calculateTotal = () => {
        return Object.keys(selections).reduce((total, item) => {
            const selectedIndices = Object.keys(selections[item]).filter(index => selections[item][index]);
            selectedIndices.forEach(index => {
                if (menuItems[item] && menuItems[item][index]) {
                    const price = menuItems[item][index].price || 0;
                    const quantity = quantities[item][index] || 0;
                    total += (quantity * price);
                }
            });
            return total;
        }, 0);
    };

    const getSelectedItemNames = () => {
        const names = [];

        Object.keys(selections).forEach(item => {
            const selectedIndices = Object.keys(selections[item]).filter(index => selections[item][index]);
            selectedIndices.forEach(index => {
                if (menuItems[item] && menuItems[item][index]) {
                    const quantity = quantities[item][index] || 0;
                    if (quantity > 0) {
                        names.push(`${menuItems[item][index].name} (x${quantity})`);
                    }
                }
            });
        });

        return names.join(', ');
    };

    const handleAddToCart = () => {
        const totalPrice = calculateTotal();
        const itemNames = getSelectedItemNames();

        // Count the total selected items
        const selectedItemCount = Object.values(selections).reduce((count, item) => {
            return count + Object.keys(item).filter(index => item[index]).length;
        }, 0);

        if (selectedItemCount < 5) {
            alert("Please select at least five items before adding to the cart.");
            return;
        }

        if (totalPrice <= 0) {
            alert("Please select at least one item before adding to the cart.");
            return;
        }

        addToCart(
            "60d5f4840c7b8f4c88d8e8e1",
            `${itemNames}`,
            totalPrice,
            1,
            "Custom food",
            "https://img.freepik.com/free-vector/modern-restaurant-menu-fast-food_52683-48982.jpg"
        );
    };

    const handleDeleteItems = () => {
        setIsDeleted(true);
        setTimeout(() => {
            setSelections({
                pizza: {},
                burger: {},
                sandwich: {},
                colddrink: {}
            });
            setQuantities({
                pizza: {},
                burger: {},
                sandwich: {},
                colddrink: {}
            });
            setIsDeleted(false); // Reset the deletion state after animation
        }, 300); // Match the duration of your transition
    };

    const totalPrice = calculateTotal();

    return (
        <div style={{
            maxWidth: '400px',
            margin: 'auto',
            padding: '15px',
            borderRadius: '8px',
            background: '#fff',
            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
            fontFamily: 'Arial, sans-serif',
            color: '#333',
            fontSize: '14px',
            lineHeight: '1.4',
            opacity: isDeleted ? 0 : 1,
            transform: isDeleted ? 'translateY(-10px)' : 'translateY(0)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}>
            <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#4CAF50', fontSize: '18px' }}>Select Your Food Items</h2>
            <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '16px', marginBottom: '15px' }}>
                <h3 style={{ color: '#4CAF50' }}>Total Price: ₹{totalPrice}</h3>
            </div>

            {/* Pizzas */}
            <div style={{ marginBottom: '15px' }}>
                <h3 style={{ color: '#4CAF50', fontSize: '16px' }}>Pizzas</h3>
                {menuItems.pizza.map((pizza, index) => (
                    <div key={pizza.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '5px', border: '1px solid #ddd', borderRadius: '5px' }}>
                        <label style={{ flexGrow: 1, cursor: 'pointer', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                checked={selections.pizza[index] || false}
                                onChange={() => handleSelectionChange('pizza', index)}
                                style={{ marginRight: '5px' }}
                            />
                            {pizza.name} - ₹{pizza.price}
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={quantities.pizza[index] || 0}
                            onChange={(e) => handleQuantityChange('pizza', index, parseInt(e.target.value) || 0)}
                            disabled={!selections.pizza[index]}
                            style={{ width: '40px', padding: '3px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '12px' }}
                        />
                    </div>
                ))}
            </div>

            {/* Burgers */}
            <div style={{ marginBottom: '15px' }}>
                <h3 style={{ color: '#4CAF50', fontSize: '16px' }}>Burgers</h3>
                {menuItems.burger.map((burger, index) => (
                    <div key={burger.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '5px', border: '1px solid #ddd', borderRadius: '5px' }}>
                        <label style={{ flexGrow: 1, cursor: 'pointer', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                checked={selections.burger[index] || false}
                                onChange={() => handleSelectionChange('burger', index)}
                                style={{ marginRight: '5px' }}
                            />
                            {burger.name} - ₹{burger.price}
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={quantities.burger[index] || 0}
                            onChange={(e) => handleQuantityChange('burger', index, parseInt(e.target.value) || 0)}
                            disabled={!selections.burger[index]}
                            style={{ width: '40px', padding: '3px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '12px' }}
                        />
                    </div>
                ))}
            </div>

            {/* Sandwiches */}
            <div style={{ marginBottom: '15px' }}>
                <h3 style={{ color: '#4CAF50', fontSize: '16px' }}>Sandwiches</h3>
                {menuItems.sandwich.map((sandwich, index) => (
                    <div key={sandwich.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '5px', border: '1px solid #ddd', borderRadius: '5px' }}>
                        <label style={{ flexGrow: 1, cursor: 'pointer', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                checked={selections.sandwich[index] || false}
                                onChange={() => handleSelectionChange('sandwich', index)}
                                style={{ marginRight: '5px' }}
                            />
                            {sandwich.name} - ₹{sandwich.price}
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={quantities.sandwich[index] || 0}
                            onChange={(e) => handleQuantityChange('sandwich', index, parseInt(e.target.value) || 0)}
                            disabled={!selections.sandwich[index]}
                            style={{ width: '40px', padding: '3px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '12px' }}
                        />
                    </div>
                ))}
            </div>

            {/* Cold Drinks */}
            <div style={{ marginBottom: '15px' }}>
                <h3 style={{ color: '#4CAF50', fontSize: '16px' }}>Cold Drinks</h3>
                {menuItems.colddrink.map((drink, index) => (
                    <div key={drink.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '5px', border: '1px solid #ddd', borderRadius: '5px' }}>
                        <label style={{ flexGrow: 1, cursor: 'pointer', fontSize: '14px' }}>
                            <input
                                type="checkbox"
                                checked={selections.colddrink[index] || false}
                                onChange={() => handleSelectionChange('colddrink', index)}
                                style={{ marginRight: '5px' }}
                            />
                            {drink.name} - ₹{drink.price}
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={quantities.colddrink[index] || 0}
                            onChange={(e) => handleQuantityChange('colddrink', index, parseInt(e.target.value) || 0)}
                            disabled={!selections.colddrink[index]}
                            style={{ width: '40px', padding: '3px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '12px' }}
                        />
                    </div>
                ))}
            </div>

            {/* Add to Cart Button */}
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <button onClick={handleAddToCart} style={{ padding: '10px 15px', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Add to Cart
                </button>
                <button onClick={handleDeleteItems} style={{ padding: '10px 15px', backgroundColor: '#f44336', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginLeft: '10px' }}>
                    Delete Items
                </button>
            </div>
        </div>
    );
};

export default FoodSelector;
