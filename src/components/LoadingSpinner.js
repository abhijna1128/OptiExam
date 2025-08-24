import React from 'react';
import { Spinner, Overlay } from 'react-bootstrap';

const LoadingSpinner = ({ 
  show = false, 
  variant = 'primary', 
  size = 'md', 
  text = 'Loading...',
  overlay = false,
  fullScreen = false 
}) => {
  if (overlay) {
    return (
      <Overlay show={show} className="d-flex align-items-center justify-content-center">
        <div className="bg-white p-4 rounded shadow text-center">
          <Spinner animation="border" variant={variant} size={size} />
          <div className="mt-2">{text}</div>
        </div>
      </Overlay>
    );
  }

  if (fullScreen) {
    return show ? (
      <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-white bg-opacity-75" style={{ zIndex: 9999 }}>
        <div className="text-center">
          <Spinner animation="border" variant={variant} size={size} />
          <div className="mt-2">{text}</div>
        </div>
      </div>
    ) : null;
  }

  return show ? (
    <div className="d-flex align-items-center justify-content-center p-3">
      <Spinner animation="border" variant={variant} size={size} className="me-2" />
      <span>{text}</span>
    </div>
  ) : null;
};

export default LoadingSpinner;
