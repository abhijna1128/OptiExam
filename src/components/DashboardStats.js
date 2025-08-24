import React from 'react';
import { Card, Row, Col, ProgressBar, Badge } from 'react-bootstrap';
import { useExamData } from '../context/ExamDataContext';

const DashboardStats = () => {
  const { examData } = useExamData();

  const calculateStats = () => {
    const totalSeats = (parseInt(examData.rows) || 0) * (parseInt(examData.columns) || 0);
    const occupiedSeats = examData.seatingArrangement?.length || 0;
    const availableSeats = totalSeats - occupiedSeats;
    const occupancyRate = totalSeats > 0 ? (occupiedSeats / totalSeats) * 100 : 0;

    return {
      totalSeats,
      occupiedSeats,
      availableSeats,
      occupancyRate
    };
  };

  const stats = calculateStats();

  const getOccupancyColor = (rate) => {
    if (rate >= 80) return 'success';
    if (rate >= 60) return 'warning';
    return 'danger';
  };

  return (
    <div className="dashboard-stats">
      <h4 className="mb-3">Seating Statistics</h4>
      
      <Row className="g-3">
        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div className="stat-icon mb-2">🪑</div>
              <Card.Title className="h3 mb-1">{stats.totalSeats}</Card.Title>
              <Card.Text className="text-muted">Total Seats</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div className="stat-icon mb-2">✅</div>
              <Card.Title className="h3 mb-1">{stats.occupiedSeats}</Card.Title>
              <Card.Text className="text-muted">Occupied Seats</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div className="stat-icon mb-2">🆓</div>
              <Card.Title className="h3 mb-1">{stats.availableSeats}</Card.Title>
              <Card.Text className="text-muted">Available Seats</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="text-center h-100">
            <Card.Body>
              <div className="stat-icon mb-2">📊</div>
              <Card.Title className="h3 mb-1">{stats.occupancyRate.toFixed(1)}%</Card.Title>
              <Card.Text className="text-muted">Occupancy Rate</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Header>
              <h6 className="mb-0">Room Information</h6>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Room Number:</span>
                <Badge bg="primary">{examData.classroomNumber || 'Not Set'}</Badge>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Seat Type:</span>
                <Badge bg="info">{examData.seatType || 'Not Set'}</Badge>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Layout:</span>
                <Badge bg="secondary">
                  {examData.rows || 0} × {examData.columns || 0}
                </Badge>
              </div>
              <div className="d-flex justify-content-between">
                <span>Exam Type:</span>
                <Badge bg={examData.examType === 'internal' ? 'warning' : 'success'}>
                  {examData.examType || 'Not Set'}
                </Badge>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header>
              <h6 className="mb-0">Occupancy Progress</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <small>Occupancy Rate</small>
                  <small>{stats.occupancyRate.toFixed(1)}%</small>
                </div>
                <ProgressBar 
                  variant={getOccupancyColor(stats.occupancyRate)}
                  now={stats.occupancyRate} 
                  className="mb-2"
                />
              </div>
              
              <div className="row text-center">
                <div className="col-6">
                  <div className="border-end">
                    <div className="h5 mb-1 text-success">{stats.occupiedSeats}</div>
                    <small className="text-muted">Occupied</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="h5 mb-1 text-muted">{stats.availableSeats}</div>
                  <small className="text-muted">Available</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {examData.subject1 && (
        <Row className="mt-4">
          <Col>
            <Card>
              <Card.Header>
                <h6 className="mb-0">Subject Information</h6>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6}>
                    <h6>Primary Subject</h6>
                    <p className="mb-1">
                      <strong>Subject:</strong> {examData.subject1}
                    </p>
                    <p className="mb-1">
                      <strong>Branch:</strong> {examData.branch1}
                    </p>
                    <p className="mb-0">
                      <strong>Starting USN:</strong> {examData.startingUSN1}
                    </p>
                  </Col>
                  {examData.subject2 && (
                    <Col md={6}>
                      <h6>Secondary Subject</h6>
                      <p className="mb-1">
                        <strong>Subject:</strong> {examData.subject2}
                      </p>
                      <p className="mb-1">
                        <strong>Branch:</strong> {examData.branch2}
                      </p>
                      <p className="mb-0">
                        <strong>Starting USN:</strong> {examData.startingUSN2}
                      </p>
                    </Col>
                  )}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default DashboardStats;
