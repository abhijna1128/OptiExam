import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert, Spinner, Tabs, Tab, Card, Badge, Table } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useExamData } from '../context/ExamDataContext';
import ToastNotification from './ToastNotification';
import LoadingSpinner from './LoadingSpinner';
import ThemeToggle from './ThemeToggle';
import InteractiveSeatingMap from './InteractiveSeatingMap';
import DashboardStats from './DashboardStats';
import axios from 'axios';

const SeatingManagement = () => {
  const { examType } = useParams();
  const navigate = useNavigate();
  const { examData, updateExamData } = useExamData();
  
  const [formData, setFormData] = useState({
    classroomNumber: examData.classroomNumber || '',
    subject1: examData.subject1 || '',
    subject2: examData.subject2 || '',
    rows: examData.rows || '',
    columns: examData.columns || '',
    seatType: examData.seatType || '3-seater'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [response, setResponse] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('info');
  const [activeTab, setActiveTab] = useState('form');
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    console.log(`Managing seating for ${examType} exam`);
    fetchSubjects();
  }, [examType]);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/seating/subjects');
      if (res.data.success) {
        setSubjects(res.data.subjects);
      }
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchStudents = async (subjectCode) => {
    try {
      const res = await axios.get(`http://localhost:3000/api/seating/students?subject_code=${subjectCode}`);
      if (res.data.success) {
        setStudents(res.data.students);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Fetch students when subject changes
    if (name === 'subject1' && value) {
      fetchStudents(value);
    }
  };

  const showNotification = (message, type = 'info') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const requestData = {
      examType,
      ...formData
    };

    try {
      // Use the real backend API
      const res = await axios.post('http://localhost:3000/api/seating/allocate-seats', requestData);
      
      if (res.data.success) {
        setResponse(res.data);
        setSuccess('Smart seating arrangement generated successfully!');
        showNotification('Smart seating arrangement generated successfully!', 'success');
        
        // Store the data in context for use in seating arrangement page
        updateExamData({
          examType,
          ...formData,
          seatingArrangement: res.data.flatSeatingData || [],
          examDate: new Date().toLocaleDateString(),
          examTime: new Date().toLocaleTimeString(),
          block: 'First Floor' // You can make this dynamic
        });
      } else {
        setError(res.data.message || 'Failed to generate seating arrangement');
        showNotification(res.data.message || 'Failed to generate seating arrangement', 'error');
      }
      
    } catch (error) {
      console.error('Error sending data to backend:', error);
      const errorMessage = error.response?.data?.message || 'Failed to generate seating arrangement. Please try again.';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePrintGrid = () => {
    if (!response) {
      setError('Please generate seating arrangement first before printing.');
      showNotification('Please generate seating arrangement first before printing.', 'warning');
      return;
    }
    navigate('/seating-arrangement');
  };

  const handleSeatUpdate = (updatedSeats) => {
    // Update the context with new seating data
    updateExamData({
      ...examData,
      seatingArrangement: updatedSeats
    });
    showNotification('Seating arrangement updated!', 'success');
  };

  const handleReset = () => {
    setFormData({
      classroomNumber: '',
      subject1: '',
      subject2: '',
      rows: '',
      columns: '',
      seatType: '3-seater'
    });
    setResponse(null);
    setError('');
    setSuccess('');
    setStudents([]);
    showNotification('Form reset successfully!', 'info');
  };

  const exportToCSV = () => {
    if (!response || !response.flatSeatingData) {
      showNotification('No data to export!', 'warning');
      return;
    }

    const csvData = [
      ['Seat Number', 'USN', 'Student Name', 'Branch', 'Subject Code', 'Subject Name', 'Bench Number', 'Position', 'Row', 'Column'],
      ...response.flatSeatingData.map(seat => [
        seat.sn,
        seat.usn,
        seat.studentName,
        seat.branch,
        seat.subjectCode,
        seat.subjectName,
        seat.benchNumber,
        seat.position,
        seat.rowPosition,
        seat.columnPosition
      ])
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seating_arrangement_${formData.classroomNumber}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification('CSV exported successfully!', 'success');
  };

  const renderSmartSeatingGrid = () => {
    if (!response || !response.seatingArrangement) return null;

    return (
      <div className="smart-seating-grid">
        <h5 className="mb-3">Smart Seating Arrangement</h5>
        <div className="allocation-rules mb-3">
          <h6>Allocation Rules:</h6>
          <ul>
            <li><strong>3-Seater Benches:</strong> {response.allocationRules['3-seater']}</li>
            <li><strong>5-Seater Benches:</strong> {response.allocationRules['5-seater']}</li>
          </ul>
        </div>
        
        <div className="subject-stats mb-3">
          <h6>Subject Statistics:</h6>
          <div className="d-flex gap-2">
            {Object.entries(response.subjectStatistics).map(([subject, count]) => (
              <Badge key={subject} bg="info" className="px-3 py-2">
                {subject}: {count} students
              </Badge>
            ))}
          </div>
        </div>

        <div className="seating-grid">
          {response.seatingArrangement.map((row, rowIndex) => (
            <div key={rowIndex} className="seating-row mb-2">
              <div className="d-flex gap-2">
                {row.map((bench, colIndex) => (
                  <div key={colIndex} className="bench-container">
                    <div className="bench-header">
                      <small className="text-muted">Bench {bench.benchNumber}</small>
                    </div>
                    <div className="bench-seats">
                      <div className={`seat ${bench.left ? 'occupied' : 'empty'}`}>
                        {bench.left ? (
                          <div>
                            <div className="student-name">{bench.left.studentName}</div>
                            <div className="student-usn">{bench.left.usn}</div>
                            <div className="student-subject">{bench.left.subjectCode}</div>
                          </div>
                        ) : (
                          <span className="empty-text">Empty</span>
                        )}
                      </div>
                      <div className={`seat center ${bench.center ? 'occupied' : 'empty'}`}>
                        {bench.center ? (
                          <div>
                            <div className="student-name">{bench.center.studentName}</div>
                            <div className="student-usn">{bench.center.usn}</div>
                            <div className="student-subject">{bench.center.subjectCode}</div>
                          </div>
                        ) : (
                          <span className="empty-text">Empty</span>
                        )}
                      </div>
                      <div className={`seat ${bench.right ? 'occupied' : 'empty'}`}>
                        {bench.right ? (
                          <div>
                            <div className="student-name">{bench.right.studentName}</div>
                            <div className="student-usn">{bench.right.usn}</div>
                            <div className="student-subject">{bench.right.subjectCode}</div>
                          </div>
                        ) : (
                          <span className="empty-text">Empty</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Container fluid className="py-4">
      <Row className="mb-3">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="mb-0">
              {examType === 'internal' ? 'Internal Exam' : 'Semester End Exam'} Smart Seating Management
            </h2>
            <ThemeToggle />
          </div>
        </Col>
      </Row>

      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-4">
        <Tab eventKey="form" title="📝 Smart Form">
          <Card>
            <Card.Body>
              {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
              {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Classroom Number</Form.Label>
                      <Form.Control
                        type="text"
                        name="classroomNumber"
                        value={formData.classroomNumber}
                        onChange={handleChange}
                        required
                        placeholder="Enter classroom number"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Seat Type</Form.Label>
                      <Form.Select
                        name="seatType"
                        value={formData.seatType}
                        onChange={handleChange}
                        required
                      >
                        <option value="3-seater">3-Seater (Different Subjects)</option>
                        <option value="5-seater">5-Seater (Same Subject)</option>
                      </Form.Select>
                      <Form.Text className="text-muted">
                        {formData.seatType === '3-seater' 
                          ? 'Allocates 2 students with different subject codes' 
                          : 'Allocates 2 students with same subject code'}
                      </Form.Text>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Subject 1 (Primary)</Form.Label>
                      <Form.Select
                        name="subject1"
                        value={formData.subject1}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Subject</option>
                        {subjects.map(subject => (
                          <option key={subject.subject_code} value={subject.subject_code}>
                            {subject.subject_code} - {subject.subject_name} ({subject.branch})
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Subject 2 (Optional)</Form.Label>
                      <Form.Select
                        name="subject2"
                        value={formData.subject2}
                        onChange={handleChange}
                      >
                        <option value="">Select Subject (Optional)</option>
                        {subjects.map(subject => (
                          <option key={subject.subject_code} value={subject.subject_code}>
                            {subject.subject_code} - {subject.subject_name} ({subject.branch})
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Rows</Form.Label>
                      <Form.Control
                        type="number"
                        name="rows"
                        value={formData.rows}
                        onChange={handleChange}
                        required
                        min="1"
                        max="20"
                        placeholder="Number of rows"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Columns</Form.Label>
                      <Form.Control
                        type="number"
                        name="columns"
                        value={formData.columns}
                        onChange={handleChange}
                        required
                        min="1"
                        max="10"
                        placeholder="Number of columns"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {formData.subject1 && students.length > 0 && (
                  <Row className="mb-3">
                    <Col>
                      <Card className="bg-light">
                        <Card.Body>
                          <h6>Available Students for {formData.subject1}:</h6>
                          <div className="d-flex flex-wrap gap-2">
                            {students.slice(0, 10).map(student => (
                              <Badge key={student.usn} bg="secondary">
                                {student.usn} - {student.student_name}
                              </Badge>
                            ))}
                            {students.length > 10 && (
                              <Badge bg="info">+{students.length - 10} more</Badge>
                            )}
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                )}

                <div className="d-flex gap-2 justify-content-center">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    disabled={loading}
                    className="px-4"
                  >
                    {loading ? (
                      <>
                        <Spinner as="span" animation="border" size="sm" className="me-2" />
                        Generating Smart Arrangement...
                      </>
                    ) : (
                      'Generate Smart Seating Arrangement'
                    )}
                  </Button>
                  
                  <Button 
                    variant="outline-secondary" 
                    onClick={handleReset}
                    className="px-4"
                  >
                    Reset Form
                  </Button>
                  
                  {response && (
                    <>
                      <Button 
                        onClick={handlePrintGrid} 
                        variant="success"
                        className="px-4"
                      >
                        Print Grid
                      </Button>
                      <Button 
                        onClick={exportToCSV} 
                        variant="info"
                        className="px-4"
                      >
                        📊 Export CSV
                      </Button>
                    </>
                  )}
                </div>
              </Form>

              {response && (
                <div className="mt-4">
                  {renderSmartSeatingGrid()}
                </div>
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="visual" title="🗺️ Visual Map">
          <Card>
            <Card.Body>
              <InteractiveSeatingMap onSeatUpdate={handleSeatUpdate} />
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="stats" title="📊 Statistics">
          <Card>
            <Card.Body>
              <DashboardStats />
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      <ToastNotification 
        show={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
      />
    </Container>
  );
};

export default SeatingManagement;
