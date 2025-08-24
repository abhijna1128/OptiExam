const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Smart Seating Allocation Algorithm
const createSmartSeatingArrangement = (students, rows, columns, seatType, subjects) => {
  const seatingArrangement = [];
  let benchNumber = 1;
  let studentIndex = 0;

  // Group students by subject
  const studentsBySubject = {};
  students.forEach(student => {
    if (!studentsBySubject[student.subject_code]) {
      studentsBySubject[student.subject_code] = [];
    }
    studentsBySubject[student.subject_code].push(student);
  });

  // Get all subject codes
  const subjectCodes = Object.keys(studentsBySubject);

  for (let row = 0; row < rows; row++) {
    const rowData = [];
    for (let col = 0; col < columns; col++) {
      if (seatType === '3-seater') {
        // 3-seater: 2 students with different subject codes
        if (studentIndex < students.length && studentIndex + 1 < students.length) {
          const student1 = students[studentIndex];
          const student2 = students[studentIndex + 1];
          
          // Ensure different subjects for 3-seater benches
          if (student1.subject_code !== student2.subject_code) {
            rowData.push({
              benchNumber,
              left: {
                sn: studentIndex + 1,
                usn: student1.usn,
                studentName: student1.student_name,
                branch: student1.branch,
                subjectCode: student1.subject_code,
                subjectName: student1.subject_name,
                position: 'left'
              },
              center: null, // Empty center seat
              right: {
                sn: studentIndex + 2,
                usn: student2.usn,
                studentName: student2.student_name,
                branch: student2.branch,
                subjectCode: student2.subject_code,
                subjectName: student2.subject_name,
                position: 'right'
              }
            });
            studentIndex += 2;
          } else {
            // If same subject, skip to next student
            studentIndex++;
            rowData.push({
              benchNumber,
              left: {
                sn: studentIndex,
                usn: student1.usn,
                studentName: student1.student_name,
                branch: student1.branch,
                subjectCode: student1.subject_code,
                subjectName: student1.subject_name,
                position: 'left'
              },
              center: null,
              right: null
            });
            studentIndex++;
          }
        } else if (studentIndex < students.length) {
          // Last student
          const student = students[studentIndex];
          rowData.push({
            benchNumber,
            left: {
              sn: studentIndex + 1,
              usn: student.usn,
              studentName: student.student_name,
              branch: student.branch,
              subjectCode: student.subject_code,
              subjectName: student.subject_name,
              position: 'left'
            },
            center: null,
            right: null
          });
          studentIndex++;
        } else {
          // Empty bench
          rowData.push({
            benchNumber,
            left: null,
            center: null,
            right: null
          });
        }
      } else if (seatType === '5-seater') {
        // 5-seater: 2 students with same subject code
        if (studentIndex < students.length && studentIndex + 1 < students.length) {
          const student1 = students[studentIndex];
          const student2 = students[studentIndex + 1];
          
          // Ensure same subject for 5-seater benches
          if (student1.subject_code === student2.subject_code) {
            rowData.push({
              benchNumber,
              left: {
                sn: studentIndex + 1,
                usn: student1.usn,
                studentName: student1.student_name,
                branch: student1.branch,
                subjectCode: student1.subject_code,
                subjectName: student1.subject_name,
                position: 'left'
              },
              center: null,
              right: {
                sn: studentIndex + 2,
                usn: student2.usn,
                studentName: student2.student_name,
                branch: student2.branch,
                subjectCode: student2.subject_code,
                subjectName: student2.subject_name,
                position: 'right'
              }
            });
            studentIndex += 2;
          } else {
            // If different subjects, place first student
            rowData.push({
              benchNumber,
              left: {
                sn: studentIndex + 1,
                usn: student1.usn,
                studentName: student1.student_name,
                branch: student1.branch,
                subjectCode: student1.subject_code,
                subjectName: student1.subject_name,
                position: 'left'
              },
              center: null,
              right: null
            });
            studentIndex++;
          }
        } else if (studentIndex < students.length) {
          // Last student
          const student = students[studentIndex];
          rowData.push({
            benchNumber,
            left: {
              sn: studentIndex + 1,
              usn: student.usn,
              studentName: student.student_name,
              branch: student.branch,
              subjectCode: student.subject_code,
              subjectName: student.subject_name,
              position: 'left'
            },
            center: null,
            right: null
          });
          studentIndex++;
        } else {
          // Empty bench
          rowData.push({
            benchNumber,
            left: null,
            center: null,
            right: null
          });
        }
      }
      benchNumber++;
    }
    seatingArrangement.push(rowData);
  }

  return seatingArrangement;
};

// POST /api/seating/allocate-seats
router.post('/allocate-seats', async (req, res) => {
  try {
    const {
      examType,
      classroomNumber,
      branch1,
      subject1,
      startingUSN1,
      branch2,
      subject2,
      startingUSN2,
      rows,
      columns,
      seatType
    } = req.body;

    console.log('Received smart seating allocation request:', req.body);

    // Validate required fields
    if (!classroomNumber || !rows || !columns) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: classroomNumber, rows, columns'
      });
    }

    // Get classroom information
    const [classroomRows] = await pool.execute(
      'SELECT * FROM classrooms WHERE classroom_number = ? AND is_active = TRUE',
      [classroomNumber]
    );

    if (classroomRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Classroom ${classroomNumber} not found or inactive`
      });
    }

    const classroom = classroomRows[0];

    // Get students based on subject criteria
    let studentsQuery = `
      SELECT id, usn, student_name, branch, subject_code, subject_name
      FROM students 
      WHERE subject_code = ? 
      ORDER BY usn
    `;
    let studentsParams = [subject1];

    // If second subject is provided, get students from both subjects
    if (subject2) {
      studentsQuery = `
        SELECT id, usn, student_name, branch, subject_code, subject_name
        FROM students 
        WHERE subject_code IN (?, ?) 
        ORDER BY subject_code, usn
      `;
      studentsParams = [subject1, subject2];
    }

    const [studentRows] = await pool.execute(studentsQuery, studentsParams);

    if (studentRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No students found for subjects: ${subject1}${subject2 ? ', ' + subject2 : ''}`
      });
    }

    // Create smart seating arrangement
    const totalBenches = parseInt(rows) * parseInt(columns);
    const seatingArrangement = createSmartSeatingArrangement(
      studentRows, 
      parseInt(rows), 
      parseInt(columns), 
      seatType, 
      [subject1, subject2].filter(Boolean)
    );

    // Flatten seating arrangement for database storage
    const flatSeatingData = [];
    seatingArrangement.forEach((row, rowIndex) => {
      row.forEach((bench, colIndex) => {
        if (bench.left) {
          flatSeatingData.push({
            ...bench.left,
            rowPosition: rowIndex + 1,
            columnPosition: colIndex + 1,
            benchNumber: bench.benchNumber
          });
        }
        if (bench.right) {
          flatSeatingData.push({
            ...bench.right,
            rowPosition: rowIndex + 1,
            columnPosition: colIndex + 1,
            benchNumber: bench.benchNumber
          });
        }
      });
    });

    // Create exam session record
    const [examSessionResult] = await pool.execute(
      `INSERT INTO exam_sessions (exam_type, subject_name, subject_code, exam_date, exam_time) 
       VALUES (?, ?, ?, CURDATE(), CURTIME())`,
      [examType, subject1, subject1]
    );

    const examSessionId = examSessionResult.insertId;

    // Create seating arrangement record
    const benchConfig = {
      seatType,
      totalBenches,
      subjects: [subject1, subject2].filter(Boolean),
      allocationRules: {
        '3-seater': '2 students with different subject codes',
        '5-seater': '2 students with same subject code'
      }
    };

    const [seatingResult] = await pool.execute(
      `INSERT INTO seating_arrangements 
       (exam_session_id, classroom_id, rows_count, columns_count, total_seats, bench_configuration) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [examSessionId, classroom.id, parseInt(rows), parseInt(columns), totalBenches, JSON.stringify(benchConfig)]
    );

    const seatingArrangementId = seatingResult.insertId;

    // Insert seat assignments
    for (const seat of flatSeatingData) {
      const student = studentRows.find(s => s.usn === seat.usn);
      if (student) {
        await pool.execute(
          `INSERT INTO seat_assignments 
           (seating_arrangement_id, student_id, seat_number, row_position, column_position, 
            bench_number, bench_position, usn, student_name, branch, subject_code) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            seatingArrangementId,
            student.id,
            seat.sn,
            seat.rowPosition,
            seat.columnPosition,
            seat.benchNumber,
            seat.position,
            seat.usn,
            seat.studentName,
            seat.branch,
            seat.subjectCode
          ]
        );
      }
    }

    // Calculate statistics
    const subjectStats = {};
    flatSeatingData.forEach(seat => {
      if (!subjectStats[seat.subjectCode]) {
        subjectStats[seat.subjectCode] = 0;
      }
      subjectStats[seat.subjectCode]++;
    });

    // Return the seating arrangement
    res.json({
      success: true,
      message: 'Smart seating arrangement created successfully',
      examSessionId,
      seatingArrangementId,
      classroomNumber,
      seatType,
      rows: parseInt(rows),
      columns: parseInt(columns),
      totalBenches,
      totalStudents: flatSeatingData.length,
      emptySeats: totalBenches * 2 - flatSeatingData.length,
      seatingArrangement,
      flatSeatingData,
      subjectStatistics: subjectStats,
      allocationRules: benchConfig.allocationRules
    });

  } catch (error) {
    console.error('Error in smart seating allocation:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during seating allocation',
      error: error.message
    });
  }
});

// GET /api/seating/arrangements - Get all seating arrangements
router.get('/arrangements', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        sa.id,
        sa.rows_count,
        sa.columns_count,
        sa.total_seats,
        sa.bench_configuration,
        sa.created_at,
        es.exam_type,
        es.subject_name,
        es.exam_date,
        es.exam_time,
        c.classroom_number,
        c.block,
        c.floor
      FROM seating_arrangements sa
      JOIN exam_sessions es ON sa.exam_session_id = es.id
      JOIN classrooms c ON sa.classroom_id = c.id
      ORDER BY sa.created_at DESC
    `);

    res.json({
      success: true,
      arrangements: rows
    });
  } catch (error) {
    console.error('Error fetching seating arrangements:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching seating arrangements',
      error: error.message
    });
  }
});

// GET /api/seating/arrangement/:id - Get specific seating arrangement
router.get('/arrangement/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Get seating arrangement details
    const [arrangementRows] = await pool.execute(`
      SELECT 
        sa.*,
        es.exam_type,
        es.subject_name,
        es.exam_date,
        es.exam_time,
        c.classroom_number,
        c.block,
        c.floor
      FROM seating_arrangements sa
      JOIN exam_sessions es ON sa.exam_session_id = es.id
      JOIN classrooms c ON sa.classroom_id = c.id
      WHERE sa.id = ?
    `, [id]);

    if (arrangementRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Seating arrangement not found'
      });
    }

    // Get seat assignments
    const [seatRows] = await pool.execute(`
      SELECT * FROM seat_assignments 
      WHERE seating_arrangement_id = ?
      ORDER BY bench_number, bench_position
    `, [id]);

    res.json({
      success: true,
      arrangement: arrangementRows[0],
      seats: seatRows
    });
  } catch (error) {
    console.error('Error fetching seating arrangement:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching seating arrangement',
      error: error.message
    });
  }
});

// GET /api/seating/students - Get students by subject
router.get('/students', async (req, res) => {
  try {
    const { subject_code } = req.query;
    
    let query = `
      SELECT id, usn, student_name, branch, subject_code, subject_name
      FROM students 
      ORDER BY subject_code, usn
    `;
    let params = [];

    if (subject_code) {
      query = `
        SELECT id, usn, student_name, branch, subject_code, subject_name
        FROM students 
        WHERE subject_code = ?
        ORDER BY usn
      `;
      params = [subject_code];
    }

    const [rows] = await pool.execute(query, params);

    res.json({
      success: true,
      students: rows
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
});

// GET /api/seating/subjects - Get all available subjects
router.get('/subjects', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT DISTINCT subject_code, subject_name, branch
      FROM students 
      ORDER BY subject_code
    `);

    res.json({
      success: true,
      subjects: rows
    });
  } catch (error) {
    console.error('Error fetching subjects:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching subjects',
      error: error.message
    });
  }
});

// GET /api/classrooms - Get all classrooms
router.get('/classrooms', async (req, res) => {
  try {
    console.log('🔍 Attempting to fetch classrooms...');
    
    // First, let's check what database we're connected to
    const [dbResult] = await pool.execute('SELECT DATABASE() as current_db');
    console.log('📊 Connected to database:', dbResult[0].current_db);
    
    // Check if classrooms table exists
    const [tableResult] = await pool.execute(`
      SELECT COUNT(*) as table_count 
      FROM information_schema.tables 
      WHERE table_schema = DATABASE() AND table_name = 'classrooms'
    `);
    console.log('📋 Classrooms table exists:', tableResult[0].table_count > 0);
    
    // Check table structure
    const [structureResult] = await pool.execute('DESCRIBE classrooms');
    console.log('🏗️ Table structure:', structureResult.map(col => col.Field));
    
    const [rows] = await pool.execute(`
      SELECT id, classroom_number, block, floor, capacity, seat_type, is_active
      FROM classrooms 
      WHERE is_active = true
      ORDER BY classroom_number
    `);

    console.log('✅ Successfully fetched classrooms:', rows.length, 'records');
    res.json(rows);
  } catch (error) {
    console.error('❌ Error fetching classrooms:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching classrooms',
      error: error.message
    });
  }
});

// GET /api/students - Get all students
router.get('/students', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT id, usn, student_name, branch, subject_code, subject_name
      FROM students 
      ORDER BY branch, subject_code, usn
    `);

    res.json(rows);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching students',
      error: error.message
    });
  }
});

module.exports = router;