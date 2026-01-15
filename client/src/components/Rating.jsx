import  { useState, useEffect } from 'react';
import './Rating.css';

const StarRating = () => {
  const [ratings, setRatings] = useState([0, 0, 0, 0, 0]); // Total ratings count for 1-5
  const [userRating, setUserRating] = useState(null); // Store the user's current rating
  const [lastRatingTime, setLastRatingTime] = useState(null); // Store the last rating time
  const [thankYouMessage, setThankYouMessage] = useState(''); // Store thank you message

  // Load initial ratings from localStorage
  useEffect(() => {
    const storedRatings = JSON.parse(localStorage.getItem('ratings')) || [0, 0, 0, 0, 0];
    setRatings(storedRatings);
    
    const token = localStorage.getItem('token');
    if (!token) {
      handleLogout();
    }

    const tokenInterval = setInterval(() => {
      const currentToken = localStorage.getItem('token');
      if (!currentToken) {
        handleLogout();
      }
    }, 1000);

    return () => clearInterval(tokenInterval);
  }, []);

  // Save ratings to localStorage
  useEffect(() => {
    localStorage.setItem('ratings', JSON.stringify(ratings));
  }, [ratings]);

  const handleRatingChange = (rating) => {
    const now = new Date();
    if (userRating === null || (now - lastRatingTime >= 5 * 60 * 1000)) {
      const newRatings = [...ratings];
      newRatings[rating - 1] += 1; // Increment the count for the selected rating
      setRatings(newRatings);
      setUserRating(rating);
      setLastRatingTime(now);
      setThankYouMessage('Thanks for your precious rating!');
      setTimeout(() => setThankYouMessage(''), 3000);
    } else {
      setThankYouMessage('Your Rating Submitted');
      setTimeout(() => setThankYouMessage(''), 3000);
    }
  };

  const handleLogout = () => {
    setUserRating(null);
    setLastRatingTime(null);
    setThankYouMessage('You have been logged out.');
  };

  const ratingPercentage = ratings.map((count) => (ratings.reduce((acc, curr) => acc + curr, 0) ? (count / ratings.reduce((acc, curr) => acc + curr, 0)) * 100 : 0));

  return (
    <div className="star-rating">
      <h2>Rate Your Experience With BiteBox</h2>
      <div className="stars">
        {['😡', '😕', '😐', '😊', '😍'].map((emoji, index) => (
          <div
            key={index}
            className={`star ${userRating === index + 1 ? 'selected' : ''}`}
            onClick={() => handleRatingChange(index + 1)}
          >
            <span className="star-icon">{emoji}</span>
            <span className="rating-percentage">{ratingPercentage[index].toFixed(1)}%</span>
          </div>
        ))}
      </div>
      {thankYouMessage && <div className="thank-you-message">{thankYouMessage}</div>}
      <div className="rating-summary">
        <h3>Rating Summary</h3>
        {ratings.map((count, index) => (
          <div key={index} className="summary-bar">
            <span>{index + 1} Star{index > 0 ? 's' : ''}</span>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${ratingPercentage[index]}%` }} />
            </div>
            <span>{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StarRating;
