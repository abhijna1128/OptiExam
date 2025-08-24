import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Badge, Button, Modal, Form } from 'react-bootstrap';
import { useExamData } from '../context/ExamDataContext';

const InteractiveSeatingMap = ({ onSeatUpdate }) => {
  const { examData } = useExamData();
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    generateSeats();
  }, [examData]);

  const generateSeats = () => {
    const rows = parseInt(examData.rows) || 5;
    const cols = parseInt(examData.columns) || 6;
    const seatType = examData.seatType || '3-seater';
    
    const newSeats = [];
    let seatNumber = 1;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        newSeats.push({
          id: seatNumber,
          row: row + 1,
          col: col + 1,
          usn: generateUSN(seatNumber),
          occupied: false,
          studentName: '',
          branch: examData.branch1 || 'CSE'
        });
        seatNumber++;
      }
    }

    setSeats(newSeats);
  };

  const generateUSN = (seatNumber) => {
    const branch = examData.branch1 || 'CSE';
    return `${branch}${String(seatNumber).padStart(3, '0')}`;
  };

  const handleSeatClick = (seat) => {
    setSelectedSeat(seat);
    setEditData({
      usn: seat.usn,
      studentName: seat.studentName,
      branch: seat.branch
    });
    setShowModal(true);
  };

  const handleSaveSeat = () => {
    const updatedSeats = seats.map(seat => 
      seat.id === selectedSeat.id 
        ? { ...seat, ...editData, occupied: true }
        : seat
    );
    setSeats(updatedSeats);
    setShowModal(false);
    
    if (onSeatUpdate) {
      onSeatUpdate(updatedSeats);
    }
  };

  const handleClearSeat = () => {
    const updatedSeats = seats.map(seat => 
      seat.id === selectedSeat.id 
        ? { ...seat, occupied: false, studentName: '', usn: generateUSN(seat.id) }
        : seat
    );
    setSeats(updatedSeats);
    setShowModal(false);
    
    if (onSeatUpdate) {
      onSeatUpdate(updatedSeats);
    }
  };

  const getSeatVariant = (seat) => {
    if (seat.occupied) return 'success';
    return 'outline-secondary';
  };

  const getSeatSize = () => {
    const cols = parseInt(examData.columns) || 6;
    if (cols <= 4) return 'lg';
    if (cols <= 6) return 'md';
    return 'sm';
  };

  return (
    <div className="interactive-seating-map">
      <div className="mb-3">
        <h5>Interactive Seating Map</h5>
        <p className="text-muted">
          Click on any seat to assign or modify student information
        </p>
      </div>

      <div className="seating-grid">
        {Array.from({ length: parseInt(examData.rows) || 5 }).map((_, rowIndex) => (
          <Row key={rowIndex} className="mb-2">
            {seats
              .filter(seat => seat.row === rowIndex + 1)
              .map(seat => (
                <Col key={seat.id} xs="auto" className="p-1">
                  <Card
                    className={`seat-card ${getSeatVariant(seat)}`}
                    onClick={() => handleSeatClick(seat)}
                    style={{ 
                      cursor: 'pointer',
                      minWidth: getSeatSize() === 'lg' ? '120px' : 
                               getSeatSize() === 'md' ? '100px' : '80px'
                    }}
                  >
                    <Card.Body className="p-2 text-center">
                      <div className="seat-number">{seat.id}</div>
                      <div className="seat-usn">{seat.usn}</div>
                      {seat.occupied && (
                        <div className="seat-name small">{seat.studentName}</div>
                      )}
                    </Card.Body>
                  </Card>
                </Col>
              ))}
          </Row>
        ))}
      </div>

      <div className="mt-3">
        <Row>
          <Col md={6}>
            <div className="d-flex align-items-center">
              <div className="seat-legend me-3">
                <Badge bg="outline-secondary" className="me-2">Empty</Badge>
                <Badge bg="success" className="me-2">Occupied</Badge>
              </div>
            </div>
          </Col>
          <Col md={6} className="text-end">
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={() => {
                const occupiedSeats = seats.filter(seat => seat.occupied);
                console.log('Occupied seats:', occupiedSeats);
              }}
            >
              Export Data
            </Button>
          </Col>
        </Row>
      </div>

      {/* Edit Seat Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Seat {selectedSeat?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>USN</Form.Label>
              <Form.Control
                type="text"
                value={editData.usn || ''}
                onChange={(e) => setEditData({...editData, usn: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Student Name</Form.Label>
              <Form.Control
                type="text"
                value={editData.studentName || ''}
                onChange={(e) => setEditData({...editData, studentName: e.target.value})}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Branch</Form.Label>
              <Form.Select
                value={editData.branch || ''}
                onChange={(e) => setEditData({...editData, branch: e.target.value})}
              >
                <option value="CSE">CSE</option>
                <option value="AIML">AIML</option>
                <option value="ECE">ECE</option>
                <option value="ME">ME</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleClearSeat}>
            Clear Seat
          </Button>
          <Button variant="primary" onClick={handleSaveSeat}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default InteractiveSeatingMap;
