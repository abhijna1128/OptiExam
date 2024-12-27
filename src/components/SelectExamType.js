import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const SelectExamType = () => {
  const [examType, setExamType] = useState('');

  const handleExamTypeChange = (type) => {
    setExamType(type);
  };

  return (
    <Container>
      <Row className="mt-4">
        <Col>
          <h4>Select Exam Type</h4>
          <Button 
            variant="primary" 
            onClick={() => handleExamTypeChange('internal')} 
            className="mr-3"
          >
            Internal Exam
          </Button>
          <Button 
            variant="primary" 
            onClick={() => handleExamTypeChange('semester')}
          >
            Semester End Exam
          </Button>
        </Col>
      </Row>

      {/* Show navigation to the seating arrangement page based on exam type */}
      {examType && (
        <Row className="mt-4">
          <Col>
            <Link to={`/seating-management/${examType}`}>
              <Button variant="success">Proceed to {examType === 'internal' ? 'Internal' : 'Semester End'} Exam Seating</Button>
            </Link>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default SelectExamType;
