import React from 'react';

const ScrollIndicator = ({ progress }) => {
  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '300px',
        height: '8px',
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: '4px',
        overflow: 'hidden',
        zIndex: 1000,
      }}
    >
      <div 
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #646cff, #61dafb)',
          borderRadius: '4px',
          transition: 'width 0.1s ease-out',
        }}
      />
    </div>
  );
};

export default ScrollIndicator;