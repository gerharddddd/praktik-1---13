import React from 'react';
import './Button.css';

// Komponen Button dengan props dan nilai default
const Button = ({
  children,
  variant = 'primary', // nilai default: 'primary'
  size = 'medium',     // nilai default: 'medium'
  onClick,
  disabled = false     // nilai default: false
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
