import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Table, Alert, Badge, Card } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useExamData } from '../context/ExamDataContext';
import axios from 'axios';
import './SeatingAllocation.css';

const SeatingAllocation = () => {
  const { examType } = useParams(); // 'internal' or 'external'
  const navigate = useNavigate();
  const { examData, updateExamData } = useExamData();
  
  const [classrooms, setClassrooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [seatingArrangement, setSeatingArrangement] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form data for exam details
  const [examForm, setExamForm] = useState({
    examDate: '',
    examTime: '',
    roomNumber: '',
    block: '',
    branch1: '',
    branch2: '',
    subjectCode1: '',
    subjectCode2: '',
    rows: 5,
    columns: 6,
    seatType: '3-seater'
  });

  // Available branches and their subjects
  const [branches] = useState(['CSE', 'ECE', 'ME', 'CE']);
  const [subjects] = useState({
    'CSE': [
      { code: 'CS301', name: 'Data Structures' },
      { code: 'CS302', name: 'Database Management' },
      { code: 'CS303', name: 'Computer Networks' }
    ],
    'ECE': [
      { code: 'EC301', name: 'Digital Electronics' },
      { code: 'EC302', name: 'Communication Systems' },
      { code: 'EC303', name: 'Microprocessors' }
    ],
    'ME': [
      { code: 'ME301', name: 'Thermodynamics' },
      { code: 'ME302', name: 'Fluid Mechanics' },
      { code: 'ME303', name: 'Machine Design' }
    ],
    'CE': [
      { code: 'CE301', name: 'Structural Analysis' },
      { code: 'CE302', name: 'Transportation Engineering' },
      { code: 'CE303', name: 'Geotechnical Engineering' }
    ]
  });

  useEffect(() => {
    fetchClassrooms();
    fetchStudents();
  }, []);

  const fetchClassrooms = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/classrooms');
      setClassrooms(response.data);
    } catch (err) {
      console.error('Error fetching classrooms:', err);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/students');
      // Handle both possible response formats
      let studentsData;
      if (response.data.success && response.data.students) {
        // Wrapped format: {success: true, students: [...]}
        studentsData = response.data.students;
      } else if (Array.isArray(response.data)) {
        // Direct array format: [...]
        studentsData = response.data;
      } else {
        console.error('Unexpected response format:', response.data);
        return;
      }
      
      setStudents(studentsData);
      console.log('Fetched students:', studentsData);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setExamForm({
      ...examForm,
      [name]: value
    });

    // Auto-fill room details when classroom is selected
    if (name === 'roomNumber') {
      const selectedRoom = classrooms.find(room => room.classroom_number === value);
      if (selectedRoom) {
        setExamForm(prev => ({
          ...prev,
          roomNumber: value,
          block: selectedRoom.block || 'Not specified',
          rows: 5, // Default rows
          columns: 6, // Default columns
          seatType: selectedRoom.seat_type || '3-seater'
        }));
      }
    }
  };

  const generateSeatingArrangement = async () => {
    if (!examForm.roomNumber || !examForm.branch1 || !examForm.subjectCode1) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // For internal exam: same branch, different subjects
      // For external exam: different branches
      const isInternal = examType === 'internal';
      
      if (isInternal && examForm.branch1 !== examForm.branch2) {
        setError('Internal exam requires same branch for both subjects');
        setLoading(false);
        return;
      }

      if (!isInternal && examForm.branch1 === examForm.branch2) {
        setError('External exam requires different branches');
        setLoading(false);
        return;
      }

      // Get students for selected subjects
      console.log('All students:', students);
      console.log('Subject 1:', examForm.subjectCode1);
      console.log('Subject 2:', examForm.subjectCode2);
      
      const subject1Students = students.filter(student => 
        student.subject_code === examForm.subjectCode1
      );
      
      const subject2Students = students.filter(student => 
        student.subject_code === examForm.subjectCode2
      );
      
      console.log('Subject 1 students:', subject1Students);
      console.log('Subject 2 students:', subject2Students);

      if (subject1Students.length === 0) {
        setError(`No students found for subject ${examForm.subjectCode1}`);
        setLoading(false);
        return;
      }

      if (subject2Students.length === 0) {
        setError(`No students found for subject ${examForm.subjectCode2}`);
        setLoading(false);
        return;
      }

      // Generate seating arrangement based on bench type
      const totalBenches = examForm.rows * examForm.columns;
      const seatingData = [];
      let studentIndex1 = 0;
      let studentIndex2 = 0;
      let benchNumber = 1;

      for (let row = 0; row < examForm.rows; row++) {
        const rowData = [];
        for (let col = 0; col < examForm.columns; col++) {
          if (examForm.seatType === '3-seater') {
            // 3-seater: 2 students with different subjects
            const bench = {
              benchNumber,
              left: null,
              center: null,
              right: null
            };

            // First student (left seat)
            if (studentIndex1 < subject1Students.length) {
              bench.left = {
                usn: subject1Students[studentIndex1].usn,
                studentName: subject1Students[studentIndex1].student_name,
                branch: subject1Students[studentIndex1].branch,
                subjectCode: subject1Students[studentIndex1].subject_code,
                subjectName: subject1Students[studentIndex1].subject_name,
                position: 'left'
              };
              studentIndex1++;
            }

            // Second student (right seat) - different subject
            if (studentIndex2 < subject2Students.length) {
              bench.right = {
                usn: subject2Students[studentIndex2].usn,
                studentName: subject2Students[studentIndex2].student_name,
                branch: subject2Students[studentIndex2].branch,
                subjectCode: subject2Students[studentIndex2].subject_code,
                subjectName: subject2Students[studentIndex2].subject_name,
                position: 'right'
              };
              studentIndex2++;
            }

            rowData.push(bench);
          } else if (examForm.seatType === '5-seater') {
            // 5-seater: 2 students with same subject
            const bench = {
              benchNumber,
              left: null,
              center: null,
              right: null
            };

            // First student (left seat)
            if (studentIndex1 < subject1Students.length) {
              bench.left = {
                usn: subject1Students[studentIndex1].usn,
                studentName: subject1Students[studentIndex1].student_name,
                branch: subject1Students[studentIndex1].branch,
                subjectCode: subject1Students[studentIndex1].subject_code,
                subjectName: subject1Students[studentIndex1].subject_name,
                position: 'left'
              };
              studentIndex1++;
            }

            // Second student (right seat) - same subject
            if (studentIndex1 < subject1Students.length) {
              bench.right = {
                usn: subject1Students[studentIndex1].usn,
                studentName: subject1Students[studentIndex1].student_name,
                branch: subject1Students[studentIndex1].branch,
                subjectCode: subject1Students[studentIndex1].subject_code,
                subjectName: subject1Students[studentIndex1].subject_name,
                position: 'right'
              };
              studentIndex1++;
            }

            rowData.push(bench);
          }
          benchNumber++;
        }
        seatingData.push(rowData);
      }

      // Calculate actual allocated students
      let actualAllocated = 0;
      seatingData.forEach(row => {
        row.forEach(bench => {
          if (bench.left) actualAllocated++;
          if (bench.right) actualAllocated++;
        });
      });

      console.log('📊 Allocation Statistics:');
      console.log('- Subject 1 students available:', subject1Students.length);
      console.log('- Subject 2 students available:', subject2Students.length);
      console.log('- Actually allocated:', actualAllocated);
      console.log('- Classroom capacity:', totalBenches * 2);

      const arrangementData = {
        examInfo: { ...examForm, examType },
        subject1Count: subject1Students.length,
        subject2Count: subject2Students.length,
        totalAllocated: actualAllocated,
        classroomCapacity: totalBenches * 2,
        seatingGrid: seatingData
      };

      setSeatingArrangement(arrangementData);
      
      // Update exam data context for other components
      updateExamData({
        ...examData,
        ...examForm,
        seatingArrangement: arrangementData,
        examType
      });

      setSuccess('Seating arrangement generated successfully!');

    } catch (err) {
      console.error('Error generating seating:', err);
      setError('Failed to generate seating arrangement');
    } finally {
      setLoading(false);
    }
  };

  const printGrid = () => {
    if (!seatingArrangement) {
      setError('Please generate seating arrangement first');
      return;
    }
    
    // Navigate to SeatingArrangement component for printing
    navigate('/seating-arrangement');
  };

  const openSeatSelector = () => {
    if (examType === 'external') {
      navigate(`/seat-selector/${examForm.roomNumber}`);
    }
  };

  return (
    <Container className="seating-allocation-container">
      <Row className="justify-content-center mt-4">
        <Col md={12}>
          <div className="exam-header">
            <h2>{examType === 'internal' ? 'Internal Exam' : 'External Exam'} Seating Allocation</h2>
            <p className="text-muted">
              {examType === 'internal' 
                ? 'Allocate students from same branch with different subjects' 
                : 'Allocate students from different branches'
              }
            </p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Card className="mb-4">
            <Card.Header>
              <h5>Exam Configuration</h5>
            </Card.Header>
            <Card.Body>
              <Form>
                <Row className="mb-3">
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Exam Date</Form.Label>
                      <Form.Control
                        type="date"
                        name="examDate"
                        value={examForm.examDate}
                        onChange={handleFormChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Exam Time</Form.Label>
                      <Form.Control
                        type="time"
                        name="examTime"
                        value={examForm.examTime}
                        onChange={handleFormChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Select Classroom</Form.Label>
                      <Form.Control
                        as="select"
                        name="roomNumber"
                        value={examForm.roomNumber}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="">Choose Classroom</option>
                        {classrooms.map(classroom => (
                          <option key={classroom.id} value={classroom.classroom_number}>
                            Room {classroom.classroom_number} - {classroom.block} - Capacity: {classroom.capacity}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Room Details</Form.Label>
                      <Form.Control
                        type="text"
                        value={examForm.roomNumber ? `${examForm.roomNumber} - ${examForm.block}` : ''}
                        disabled
                        placeholder="Select classroom first"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Branch 1</Form.Label>
                      <Form.Control
                        as="select"
                        name="branch1"
                        value={examForm.branch1}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="">Select Branch</option>
                        {branches.map(branch => (
                          <option key={branch} value={branch}>{branch}</option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Subject Code (Branch 1)</Form.Label>
                      <Form.Control
                        as="select"
                        name="subjectCode1"
                        value={examForm.subjectCode1}
                        onChange={handleFormChange}
                        required
                        disabled={!examForm.branch1}
                      >
                        <option value="">Select Subject</option>
                        {examForm.branch1 && subjects[examForm.branch1] && subjects[examForm.branch1].map(subject => (
                          <option key={subject.code} value={subject.code}>
                            {subject.code} - {subject.name}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Branch 2</Form.Label>
                      <Form.Control
                        as="select"
                        name="branch2"
                        value={examForm.branch2}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="">Select Branch</option>
                        {branches.map(branch => (
                          <option key={branch} value={branch}>{branch}</option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Subject Code (Branch 2)</Form.Label>
                      <Form.Control
                        as="select"
                        name="subjectCode2"
                        value={examForm.subjectCode2}
                        onChange={handleFormChange}
                        required
                        disabled={!examForm.branch2}
                      >
                        <option value="">Select Subject</option>
                        {examForm.branch2 && subjects[examForm.branch2] && subjects[examForm.branch2].map(subject => (
                          <option key={subject.code} value={subject.code}>
                            {subject.code} - {subject.name}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3">
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Rows</Form.Label>
                      <Form.Control
                        type="number"
                        name="rows"
                        value={examForm.rows}
                        onChange={handleFormChange}
                        required
                        min="1"
                        max="20"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Columns</Form.Label>
                      <Form.Control
                        type="number"
                        name="columns"
                        value={examForm.columns}
                        onChange={handleFormChange}
                        required
                        min="1"
                        max="10"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Seat Type</Form.Label>
                      <Form.Select
                        name="seatType"
                        value={examForm.seatType}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="3-seater">3-Seater (Different Subjects)</option>
                        <option value="5-seater">5-Seater (Same Subject)</option>
                      </Form.Select>
                      <Form.Text className="text-muted">
                        {examForm.seatType === '3-seater' 
                          ? 'Allocates 2 students with different subject codes' 
                          : 'Allocates 2 students with same subject code'}
                      </Form.Text>
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label>Actions</Form.Label>
                      <div className="d-grid gap-2">
                        {examType === 'external' && (
                          <Button 
                            variant="info" 
                            onClick={openSeatSelector}
                            className="mb-2"
                          >
                            🪑 Configure Benches
                          </Button>
                        )}
                        <Button
                          variant="primary"
                          onClick={generateSeatingArrangement}
                          disabled={loading}
                        >
                          {loading ? 'Generating...' : 'Generate Seating Arrangement'}
                        </Button>
                        {seatingArrangement && (
                          <Button
                            variant="success"
                            onClick={printGrid}
                          >
                            📄 Print Grid
                          </Button>
                        )}
                      </div>
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>

          {/* Statistics */}
          {seatingArrangement && (
            <Card className="mb-4">
              <Card.Header>
                <h5>Allocation Statistics</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={4}>
                    <Table bordered size="sm">
                      <thead>
                        <tr>
                          <th>Course name</th>
                          <th>Allocated</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{examForm.subjectCode1}({examForm.branch1})</td>
                          <td>{seatingArrangement.subject1Count}</td>
                        </tr>
                        <tr>
                          <td>{examForm.subjectCode2}({examForm.branch2})</td>
                          <td>{seatingArrangement.subject2Count}</td>
                        </tr>
                      </tbody>
                    </Table>
                  </Col>
                  <Col md={4}>
                    <div className="text-center p-3 border rounded">
                      <h3>{seatingArrangement.totalAllocated}</h3>
                      <p>Students Allocated</p>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="text-center p-3 border rounded">
                      <h6>Classroom Capacity</h6>
                      <Badge bg="info" className="me-2">
                        Capacity: {seatingArrangement.classroomCapacity}
                      </Badge>
                      <Badge bg="success" className="me-2">
                        Used: {seatingArrangement.totalAllocated}
                      </Badge>
                      <Badge bg="warning">
                        Available: {seatingArrangement.classroomCapacity - seatingArrangement.totalAllocated}
                      </Badge>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default SeatingAllocation;
