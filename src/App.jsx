import React from 'react';
import WelcomePopup from './components/WelcomePopup.jsx';
import ImageCarousel from './components/ImageCarousel.jsx';
import DragDropList from './components/DragDropList.jsx';

const App = () => {
  return (
    <div className="App">
      <WelcomePopup />
      <ImageCarousel />
      <DragDropList />
    </div>
  );
};

export default App;
