import  { useState, useEffect } from 'react';
import './ImageSlider.css';

const ImageSlider = () => {
  const [active, setActive] = useState(0);

  const slides = [
    {
      image: "/veg.png",
      // text: ""
    },
    {
      image: "/1.jpg",
      // text: "Subscribe for tiffin service!"
    },
    {
      image: "/pizza.png",
      // text: "Customise your menu the way you want"
    },

    {
      image: "/biryani.png",
      // text: "nahi laye lunch bitebox ke sath kro munch"
    },

  ];

  const lengthitems = slides.length - 1;

  const nextSlide = () => {
    setActive(active === lengthitems ? 0 : active + 1);
  };

  const prevSlide = () => {
    setActive(active === 0 ? lengthitems : active - 1);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [active]);

  const reloadSlider = (key) => {
    setActive(key);
  };

  return (
    <>
      <div className="slider">
        <div className="list" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((slide, index) => (
            <div className="item" key={index}>
              <img src={slide.image} alt={`slide${index + 1}`} />
              <div className="text-overlay">
                <h5 style={{color:"white"}}>{slide.text}</h5>
              </div>
            </div>
          ))}
        </div>
        {/* <div className="buttons">
          <button id="prev" onClick={prevSlide}>&lt;</button>
          <button id="next" onClick={nextSlide}>&gt;</button>
        </div> */}
      </div>
    </>
  );
};

export default ImageSlider;