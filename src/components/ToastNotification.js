import React, { useState, useEffect } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

const ToastNotification = ({ show, message, type = 'info', onClose }) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    setIsVisible(show);
  }, [show]);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  const getToastVariant = () => {
    switch (type) {
      case 'success':
        return 'success';
      case 'error':
        return 'danger';
      case 'warning':
        return 'warning';
      default:
        return 'info';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast 
        show={isVisible} 
        onClose={handleClose}
        delay={5000}
        autohide
        bg={getToastVariant()}
      >
        <Toast.Header>
          <strong className="me-auto">
            {getIcon()} {type.charAt(0).toUpperCase() + type.slice(1)}
          </strong>
        </Toast.Header>
        <Toast.Body className={type === 'error' ? 'text-white' : ''}>
          {message}
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default ToastNotification;
