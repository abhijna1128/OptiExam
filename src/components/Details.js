import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Details = () => {
  const [classroomNumber, setClassroomNumber] = useState('');
  const [blockFloor, setBlockFloor] = useState('');
  const [branch1, setBranch1] = useState('');
  const [subject1, setSubject1] = useState('');
  const [branch2, setBranch2] = useState('');
  const [subject2, setSubject2] = useState('');
  const [benchType, setBenchType] = useState('3-seater'); // Default bench type

  // Track the USN rows for each branch
  const [branch1USNRows, setBranch1USNRows] = useState([{ usn: '' }]);
  const [branch2USNRows, setBranch2USNRows] = useState([{ usn: '' }]);

  const navigate = useNavigate();

  // Handle adding a new USN row for branch 1
  const addBranch1USNRow = () => {
    setBranch1USNRows([...branch1USNRows, { usn: '' }]);
  };

  // Handle removing a USN row for branch 1
  const removeBranch1USNRow = (index) => {
    const updatedRows = [...branch1USNRows];
    updatedRows.splice(index, 1);
    setBranch1USNRows(updatedRows);
  };

  // Handle adding a new USN row for branch 2
  const addBranch2USNRow = () => {
    setBranch2USNRows([...branch2USNRows, { usn: '' }]);
  };

  // Handle removing a USN row for branch 2
  const removeBranch2USNRow = (index) => {
    const updatedRows = [...branch2USNRows];
    updatedRows.splice(index, 1);
    setBranch2USNRows(updatedRows);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent form submission

    // Prepare the allocation data to send to the backend
    const allocationData = {
      classroom_number: classroomNumber,
      no_of_rows: blockFloor, // Use blockFloor as rows, assuming this field is meant to store row number
      no_of_columns: 1, // Assuming 1 column per row for simplicity
      course_id1: subject1,  // Assuming subject1 and subject2 can serve as course IDs
      course_id2: subject2,
      starting_student_id1: 1, // Starting student ID, assuming '1' as default for now
      starting_student_id2: 1, // Starting student ID, assuming '1' as default for now
      seat_types: [benchType], // Array with the bench type for allocation
      branch1_usns: branch1USNRows.map(row => row.usn),
      branch2_usns: branch2USNRows.map(row => row.usn),
    };

    try {
      // Send the allocation data to the backend API
      const response = await axios.post(
        'http://localhost:3000/allocateSeats', // Backend API URL
        allocationData
      );

      // Handle the response (navigate to another page or display success message)
      console.log(response.data);
      navigate('/seat-allocation-success', { state: response.data });
    } catch (error) {
      console.error('Error during seat allocation:', error);
      alert('An error occurred while allocating seats.');
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Seat Allotment</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formClassroomNumber" className="mb-3">
          <Form.Label>Classroom Number</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter classroom number"
            value={classroomNumber}
            onChange={(e) => setClassroomNumber(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="formBlockFloor" className="mb-3">
          <Form.Label>Block/Floor</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter block or floor"
            value={blockFloor}
            onChange={(e) => setBlockFloor(e.target.value)}
            required
          />
        </Form.Group>

        <h5>Branch 1 Details</h5>
        <Form.Group controlId="formBranch1" className="mb-3">
          <Form.Label>Branch Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter branch name"
            value={branch1}
            onChange={(e) => setBranch1(e.target.value)}
            required
          />
        </Form.Group>
        <Form.Group controlId="formSubject1" className="mb-3">
          <Form.Label>Subject</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter subject"
            value={subject1}
            onChange={(e) => setSubject1(e.target.value)}
            required
          />
        </Form.Group>

        <h6>USN for Branch 1</h6>
        {branch1USNRows.map((row, index) => (
          <Row key={index} className="mb-2">
            <Col>
              <Form.Control
                type="text"
                placeholder={`Enter USN for student ${index + 1}`}
                value={row.usn}
                onChange={(e) => {
                  const updatedRows = [...branch1USNRows];
                  updatedRows[index].usn = e.target.value;
                  setBranch1USNRows(updatedRows);
                }}
                required
              />
            </Col>
            <Col>
              {branch1USNRows.length > 1 && (
                <Button
                  variant="danger"
                  onClick={() => removeBranch1USNRow(index)}
                >
                  Remove
                </Button>
              )}
            </Col>
          </Row>
        ))}
        <Button variant="success" onClick={addBranch1USNRow}>
          Add USN for Branch 1
        </Button>

        <h5>Branch 2 Details</h5>
        <Form.Group controlId="formBranch2" className="mb-3">
          <Form.Label>Branch Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter branch name"
            value={branch2}
            onChange={(e) => setBranch2(e.target.value)}
            required
          />
        </Form.Group>
        <Form.Group controlId="formSubject2" className="mb-3">
          <Form.Label>Subject</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter subject"
            value={subject2}
            onChange={(e) => setSubject2(e.target.value)}
            required
          />
        </Form.Group>

        <h6>USN for Branch 2</h6>
        {branch2USNRows.map((row, index) => (
          <Row key={index} className="mb-2">
            <Col>
              <Form.Control
                type="text"
                placeholder={`Enter USN for student ${index + 1}`}
                value={row.usn}
                onChange={(e) => {
                  const updatedRows = [...branch2USNRows];
                  updatedRows[index].usn = e.target.value;
                  setBranch2USNRows(updatedRows);
                }}
                required
              />
            </Col>
            <Col>
              {branch2USNRows.length > 1 && (
                <Button
                  variant="danger"
                  onClick={() => removeBranch2USNRow(index)}
                >
                  Remove
                </Button>
              )}
            </Col>
          </Row>
        ))}
        <Button variant="success" onClick={addBranch2USNRow}>
          Add USN for Branch 2
        </Button>

        <Form.Group controlId="formBenchType" className="mb-3">
          <Form.Label>Bench Type</Form.Label>
          <Form.Select
            value={benchType}
            onChange={(e) => setBenchType(e.target.value)}
            required
          >
            <option value="3-seater">3-Seater Bench</option>
            <option value="5-seater">5-Seater Bench</option>
          </Form.Select>
        </Form.Group>

        <Button variant="primary" type="submit" className="mt-3">
          Proceed to Seat Selection
        </Button>
      </Form>
    </Container>
  );
};

export default Details;
