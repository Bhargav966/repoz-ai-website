// components/TryForFreeRedirectButton.tsx
import React, { useState } from 'react'; // Import useState hook
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const TryForFreeRedirectButton = () => {
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);

  const handleRedirect = () => {
    navigate("/try-for-free");
  };

  // Define base styles for the button
  const baseButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem', 
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '1rem',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)', 
    transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.1s ease',
  };

  
  const defaultStateStyles = {
    border: '1px solid #ccc', 
    backgroundColor: 'blue',
    color: 'white',
  };

  
  const hoverStateStyles = {
    border: '1px solid blue', 
    backgroundColor: 'white', 
    color: 'blue', 
  };

  
  const currentButtonStyle = {
    ...baseButtonStyle,
    ...(isHovered ? hoverStateStyles : defaultStateStyles),
  };


  return (
    <div
      style={{
        position: 'fixed', 
        bottom: '10px',  
        right: '20px',  
        zIndex: 1000,      
      }}
    >
      <button
        onClick={handleRedirect}
        
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        
        style={currentButtonStyle}
      >
        <ArrowLeft size={18} /> 
        Back 
      </button>
    </div>
  );
};

export default TryForFreeRedirectButton;
