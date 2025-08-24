import React, { useState } from "react";
import { useExamData } from '../context/ExamDataContext';
import { Button, Container, Row, Col, Card, Badge } from 'react-bootstrap';
import "./SeatingArrangement.css";

const SeatingArrangement = () => {
  const { examData } = useExamData();
  const [absentees, setAbsentees] = useState('');
  const [answerBookletsUsed, setAnswerBookletsUsed] = useState('');
  const [blankBooksReturned, setBlankBooksReturned] = useState('');
  const [defectiveBooks, setDefectiveBooks] = useState('');
  const [replacedBooks, setReplacedBooks] = useState('');

  // Generate seating data based on context data
  const generateSeatingData = () => {
    console.log('Exam data received:', examData);
    
    if (!examData.seatingArrangement) {
      console.log('No seating arrangement found, using fallback data');
      // Fallback to default data if no seating arrangement is available
      return [
        { sn: 1, usn: "CSE001" },
        { sn: 6, usn: "AIML001" },
        { sn: 11, usn: "CSE006" },
        { sn: 16, usn: "AIML006" },
        { sn: 21, usn: "CSE011" },
        { sn: 26, usn: "AIML011" },
        { sn: 2, usn: "CSE002" },
        { sn: 7, usn: "AIML002" },
        { sn: 12, usn: "CSE007" },
        { sn: 17, usn: "AIML007" },
        { sn: 22, usn: "CSE012" },
        { sn: 27, usn: "AIML012" },
        { sn: 3, usn: "CSE003" },
        { sn: 8, usn: "AIML003" },
        { sn: 13, usn: "CSE008" },
        { sn: 18, usn: "AIML008" },
        { sn: 23, usn: "CSE013" },
        { sn: 28, usn: "AIML013" },
        { sn: 4, usn: "CSE004" },
        { sn: 9, usn: "AIML004" },
        { sn: 14, usn: "CSE009" },
        { sn: 19, usn: "AIML009" },
        { sn: 24, usn: "CSE014" },
        { sn: 29, usn: "AIML014" },
        { sn: 5, usn: "CSE005" },
        { sn: 10, usn: "AIML005" },
        { sn: 15, usn: "CSE010" },
        { sn: 20, usn: "AIML010" },
        { sn: 25, usn: "CSE015" },
        { sn: 30, usn: "AIML015" },
      ];
    }

    // Check if it's the new format with seatingGrid
    if (examData.seatingArrangement.seatingGrid) {
      console.log('Using new seating grid format');
      const flatSeatingData = [];
      let studentNumber = 1;
      
      examData.seatingArrangement.seatingGrid.forEach((row, rowIndex) => {
        row.forEach((bench, colIndex) => {
          if (bench.left) {
            flatSeatingData.push({
              sn: studentNumber++,
              usn: bench.left.usn,
              studentName: bench.left.studentName,
              branch: bench.left.branch,
              subjectCode: bench.left.subjectCode
            });
          }
          if (bench.right) {
            flatSeatingData.push({
              sn: studentNumber++,
              usn: bench.right.usn,
              studentName: bench.right.studentName,
              branch: bench.right.branch,
              subjectCode: bench.right.subjectCode
            });
          }
        });
      });
      
      console.log('Flattened seating data:', flatSeatingData);
      return flatSeatingData;
    }

    // Use the actual seating arrangement from context (old format)
    console.log('Using old seating arrangement format');
    return examData.seatingArrangement;
  };

  const seatingData = generateSeatingData();

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <Container fluid className="seating-arrangement-container">
      <div className="print-header d-none d-print-block">
        <h1>Sahyadri College of Engineering & Management, Mangaluru</h1>
      </div>

      <div className="d-print-none mb-3">
        <Row className="align-items-center">
          <Col>
            <h2 className="mb-0">Seating Arrangement</h2>
          </Col>
          <Col xs="auto">
            <Button variant="outline-primary" onClick={handleBack} className="me-2">
              ← Back
            </Button>
            <Button variant="primary" onClick={handlePrint}>
              🖨️ Print
            </Button>
          </Col>
        </Row>
      </div>

      <Card className="mb-4">
        <Card.Header>
          <h3 className="text-center mb-0">
            Sahyadri College of Engineering & Management, Mangaluru
          </h3>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={3}>
              <label className="fw-bold">Exam Date:</label>
              <input 
                type="text" 
                className="form-control" 
                value={examData.examDate || examData.seatingArrangement?.examInfo?.examDate || "27-12-2024"} 
                readOnly 
              />
            </Col>
            <Col md={3}>
              <label className="fw-bold">Exam Time:</label>
              <input 
                type="text" 
                className="form-control" 
                value={examData.examTime || examData.seatingArrangement?.examInfo?.examTime || "8:30 AM"} 
                readOnly 
              />
            </Col>
            <Col md={3}>
              <label className="fw-bold">Room No:</label>
              <input 
                type="text" 
                className="form-control" 
                value={examData.roomNumber || examData.seatingArrangement?.examInfo?.roomNumber || "101"} 
                readOnly 
              />
            </Col>
            <Col md={3}>
              <label className="fw-bold">Block:</label>
              <input 
                type="text" 
                className="form-control" 
                value={examData.block || examData.seatingArrangement?.examInfo?.block || "First Floor"} 
                readOnly 
              />
            </Col>
          </Row>

          <div className="course-info mb-4">
            <h5>Course Information</h5>
            <div className="table-responsive">
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>Course Name</th>
                    <th>No. of Candidates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{examData.subjectCode1 || examData.seatingArrangement?.examInfo?.subjectCode1 || "Data Structures (CSE)"}</td>
                    <td>
                      <Badge bg="primary">{examData.seatingArrangement?.subject1Count || examData.rows * examData.columns || 15}</Badge>
                    </td>
                  </tr>
                  {(examData.subjectCode2 || examData.seatingArrangement?.examInfo?.subjectCode2) && (
                    <tr>
                      <td>{examData.subjectCode2 || examData.seatingArrangement?.examInfo?.subjectCode2}</td>
                      <td>
                        <Badge bg="secondary">{examData.seatingArrangement?.subject2Count || examData.rows * examData.columns || 15}</Badge>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="seating-arrangement">
            <h4 className="text-center mb-3">SEATING ARRANGEMENT</h4>
            <div className="table-responsive">
              <table className="table table-bordered seat-table">
                <thead className="table-dark">
                  <tr>
                    <th>SN</th>
                    <th>USN</th>
                    <th>SN</th>
                    <th>USN</th>
                    <th>SN</th>
                    <th>USN</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: Math.ceil(seatingData.length / 3) }).map((_, rowIndex) => (
                    <tr key={rowIndex}>
                      {seatingData.slice(rowIndex * 3, rowIndex * 3 + 3).map((seat, seatIndex) => (
                        <React.Fragment key={seat.sn}>
                          <td className="text-center">{seat.sn}</td>
                          <td className="text-center fw-bold">{seat.usn}</td>
                        </React.Fragment>
                      ))}
                      {/* Fill empty cells if needed */}
                      {Array.from({ length: Math.max(0, 3 - seatingData.slice(rowIndex * 3, rowIndex * 3 + 3).length) }).map((_, index) => (
                        <React.Fragment key={`empty-${index}`}>
                          <td className="text-center">-</td>
                          <td className="text-center">-</td>
                        </React.Fragment>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Row className="mt-4">
            <Col md={6}>
              <div className="mb-3">
                <label className="fw-bold">USN of Absentees:</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={absentees}
                  onChange={(e) => setAbsentees(e.target.value)}
                  placeholder="Enter absent USNs separated by commas"
                />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="fw-bold">No. of Answer Booklet Used:</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={answerBookletsUsed}
                  onChange={(e) => setAnswerBookletsUsed(e.target.value)}
                />
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <div className="mb-3">
                <label className="fw-bold">Sl. No. of Blank Answer Books Returned:</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={blankBooksReturned}
                  onChange={(e) => setBlankBooksReturned(e.target.value)}
                />
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="fw-bold">Sl. No. of Defective/Replaced Answer Books:</label>
                <Row>
                  <Col>
                    <label>Defective:</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={defectiveBooks}
                      onChange={(e) => setDefectiveBooks(e.target.value)}
                    />
                  </Col>
                  <Col>
                    <label>Replaced:</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={replacedBooks}
                      onChange={(e) => setReplacedBooks(e.target.value)}
                    />
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>

          <div className="invigilator-section mt-4 p-3 border rounded">
            <h5>Invigilator Information</h5>
            <Row>
              <Col md={3}>
                <label className="fw-bold">Name of the Invigilator:</label>
                <input type="text" className="form-control" />
              </Col>
              <Col md={3}>
                <label className="fw-bold">Department:</label>
                <input type="text" className="form-control" />
              </Col>
              <Col md={3}>
                <label className="fw-bold">Contact Number:</label>
                <input type="text" className="form-control" />
              </Col>
              <Col md={3}>
                <label className="fw-bold">Sign with Date:</label>
                <input type="text" className="form-control" />
              </Col>
            </Row>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default SeatingArrangement;
