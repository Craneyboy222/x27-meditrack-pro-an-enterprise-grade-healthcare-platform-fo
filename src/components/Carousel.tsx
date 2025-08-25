import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="relative">
      <button onClick={goToPrevious} className="absolute left-0 p-2 bg-gray-800 text-white">
        Previous
      </button>
      <img src={images[currentIndex]} alt="Carousel" className="w-full h-auto" />
      <button onClick={goToNext} className="absolute right-0 p-2 bg-gray-800 text-white">
        Next
      </button>
    </div>
  );
};

export default Carousel;
