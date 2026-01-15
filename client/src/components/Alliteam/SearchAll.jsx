import { useState } from 'react';
import allItems from './Alliteam'; // Make sure allItems is an array of objects

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);

  // When the user types something, filter items based on the search term
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    // Filter items by checking if the 'name' property includes the search term
    setFilteredItems(
      allItems.filter(item => 
        item.name && item.name.toLowerCase().includes(term)
      )
    );
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search items..."
        value={searchTerm}
        onChange={handleSearch}
        style={{
          width: '300px',
          padding: '8px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          boxShadow: '0 0 5px rgba(0, 0, 0, 0.1)'
        }}
      />
      
      {/* Display filtered results */}
      <div>
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))
        ) : (
          <p>No items found</p>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
