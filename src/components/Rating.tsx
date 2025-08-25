import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRate }) => {
  const [currentRating, setCurrentRating] = useState(0);

  const handleRate = (rating: number) => {
    setCurrentRating(rating);
    onRate(rating);
  };

  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <button
          key={index}
          onClick={() => handleRate(index + 1)}
          className={
            index < currentRating ? 'text-yellow-500' : 'text-gray-500'
          }
          aria-label={`Rate ${index + 1} star${index + 1 > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
