import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';

const WelcomePopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Modal show={show} onHide={() => setShow(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Welcome!</Modal.Title>
      </Modal.Header>
      <Modal.Body>Welcome to my UI Showcase 🎉</Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={() => setShow(false)}>
          Let's Go!
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default WelcomePopup;
