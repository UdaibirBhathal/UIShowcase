import React, { useState } from 'react';

const images = [
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80', // book
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80', // space
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80', // code
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80' // nature
];

const ImageSlider = () => {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const goNext = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const goPrev = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <div className="container mt-4 text-center">
      <h3>Image Slider</h3>
      <div style={styles.slider}>
        <button onClick={goPrev} style={styles.button}>❮</button>
        <img
          src={images[current]}
          alt={`Slide ${current}`}
          style={styles.image}
        />
        <button onClick={goNext} style={styles.button}>❯</button>
      </div>
    </div>
  );
};

const styles = {
  slider: {
    position: 'relative',
    width: '100%',
    maxWidth: '800px',
    margin: 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  button: {
    fontSize: '24px',
    padding: '10px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#333',
    userSelect: 'none'
  }
};

export default ImageSlider;
