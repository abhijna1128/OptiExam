-- Exam Management System Database Schema
-- Run this SQL to create all necessary tables

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS exam_management;
USE exam_management;

-- Students table to store student information
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usn VARCHAR(20) UNIQUE NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    branch VARCHAR(10) NOT NULL,
    semester INT NOT NULL,
    subject_code VARCHAR(20) NOT NULL,
    subject_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Exam sessions table
CREATE TABLE IF NOT EXISTS exam_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    exam_type ENUM('internal', 'semester_end') NOT NULL,
    subject_name VARCHAR(100) NOT NULL,
    subject_code VARCHAR(20),
    exam_date DATE NOT NULL,
    exam_time TIME NOT NULL,
    duration_minutes INT DEFAULT 180,
    total_marks INT DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Classrooms table
CREATE TABLE IF NOT EXISTS classrooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    classroom_number VARCHAR(20) UNIQUE NOT NULL,
    block VARCHAR(50),
    floor VARCHAR(20),
    capacity INT NOT NULL,
    seat_type ENUM('3-seater', '5-seater', 'mixed') DEFAULT '3-seater',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seating arrangements table
CREATE TABLE IF NOT EXISTS seating_arrangements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    exam_session_id INT,
    classroom_id INT,
    rows_count INT NOT NULL,
    columns_count INT NOT NULL,
    total_seats INT NOT NULL,
    bench_configuration JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (exam_session_id) REFERENCES exam_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (classroom_id) REFERENCES classrooms(id) ON DELETE CASCADE
);

-- Individual seat assignments
CREATE TABLE IF NOT EXISTS seat_assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seating_arrangement_id INT,
    student_id INT,
    seat_number INT NOT NULL,
    row_position INT NOT NULL,
    column_position INT NOT NULL,
    bench_number INT NOT NULL,
    bench_position ENUM('left', 'center', 'right') DEFAULT 'left',
    usn VARCHAR(20) NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    branch VARCHAR(10) NOT NULL,
    subject_code VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seating_arrangement_id) REFERENCES seating_arrangements(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL
);

-- Sample data for testing

-- Insert sample students with different subjects (4 branches, 3 subjects each, 30+ students per branch)
INSERT INTO students (usn, student_name, branch, semester, subject_code, subject_name) VALUES
-- CSE Students - Data Structures (10 students)
('CSE001', 'John Doe', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE002', 'Jane Smith', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE003', 'Mike Johnson', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE004', 'Sarah Wilson', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE005', 'David Brown', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE006', 'Emily Davis', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE007', 'Michael Miller', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE008', 'Jessica Garcia', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE009', 'Christopher Rodriguez', 'CSE', 3, 'CS301', 'Data Structures'),
('CSE010', 'Amanda Martinez', 'CSE', 3, 'CS301', 'Data Structures'),

-- CSE Students - Database Management (10 students)
('CSE011', 'James Taylor', 'CSE', 3, 'CS302', 'Database Management'),
('CSE012', 'Ashley Anderson', 'CSE', 3, 'CS302', 'Database Management'),
('CSE013', 'Robert Thomas', 'CSE', 3, 'CS302', 'Database Management'),
('CSE014', 'Lisa Jackson', 'CSE', 3, 'CS302', 'Database Management'),
('CSE015', 'William White', 'CSE', 3, 'CS302', 'Database Management'),
('CSE016', 'Maria Harris', 'CSE', 3, 'CS302', 'Database Management'),
('CSE017', 'Daniel Clark', 'CSE', 3, 'CS302', 'Database Management'),
('CSE018', 'Jennifer Lewis', 'CSE', 3, 'CS302', 'Database Management'),
('CSE019', 'Matthew Walker', 'CSE', 3, 'CS302', 'Database Management'),
('CSE020', 'Nicole Hall', 'CSE', 3, 'CS302', 'Database Management'),

-- CSE Students - Computer Networks (10 students)
('CSE021', 'Andrew Allen', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE022', 'Stephanie Young', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE023', 'Kevin King', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE024', 'Laura Wright', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE025', 'Ryan Lopez', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE026', 'Michelle Hill', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE027', 'Steven Scott', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE028', 'Kimberly Green', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE029', 'Edward Adams', 'CSE', 3, 'CS303', 'Computer Networks'),
('CSE030', 'Angela Baker', 'CSE', 3, 'CS303', 'Computer Networks'),

-- ECE Students - Digital Electronics (10 students)
('ECE001', 'Robert Alexander', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE002', 'Jennifer Russell', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE003', 'William Griffin', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE004', 'Ashley Diaz', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE005', 'James Hayes', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE006', 'Nicole Sanders', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE007', 'Christopher Price', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE008', 'Amanda Bennett', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE009', 'Michael Wood', 'ECE', 3, 'EC301', 'Digital Electronics'),
('ECE010', 'Jessica Barnes', 'ECE', 3, 'EC301', 'Digital Electronics'),

-- ECE Students - Communication Systems (10 students)
('ECE011', 'David Ross', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE012', 'Sarah Henderson', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE013', 'John Coleman', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE014', 'Emily Jenkins', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE015', 'Matthew Perry', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE016', 'Lisa Powell', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE017', 'Andrew Patterson', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE018', 'Stephanie Hughes', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE019', 'Kevin Flores', 'ECE', 3, 'EC302', 'Communication Systems'),
('ECE020', 'Laura Washington', 'ECE', 3, 'EC302', 'Communication Systems'),

-- ECE Students - Microprocessors (10 students)
('ECE021', 'Ryan Butler', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE022', 'Michelle Simmons', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE023', 'Steven Foster', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE024', 'Kimberly Gonzales', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE025', 'Edward Bryant', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE026', 'Angela Alexander', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE027', 'Robert Russell', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE028', 'Jennifer Griffin', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE029', 'William Diaz', 'ECE', 3, 'EC303', 'Microprocessors'),
('ECE030', 'Ashley Hayes', 'ECE', 3, 'EC303', 'Microprocessors'),

-- ME Students - Thermodynamics (10 students)
('ME001', 'Lisa Powell', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME002', 'Andrew Patterson', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME003', 'Stephanie Hughes', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME004', 'Kevin Flores', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME005', 'Laura Washington', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME006', 'Ryan Butler', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME007', 'Michelle Simmons', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME008', 'Steven Foster', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME009', 'Kimberly Gonzales', 'ME', 3, 'ME301', 'Thermodynamics'),
('ME010', 'Edward Bryant', 'ME', 3, 'ME301', 'Thermodynamics'),

-- ME Students - Fluid Mechanics (10 students)
('ME011', 'Angela Alexander', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME012', 'Robert Russell', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME013', 'Jennifer Griffin', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME014', 'William Diaz', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME015', 'Ashley Hayes', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME016', 'Thomas Wilson', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME017', 'Emma Davis', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME018', 'Oliver Johnson', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME019', 'Sophia Brown', 'ME', 3, 'ME302', 'Fluid Mechanics'),
('ME020', 'Lucas Miller', 'ME', 3, 'ME302', 'Fluid Mechanics'),

-- ME Students - Machine Design (10 students)
('ME021', 'Ava Garcia', 'ME', 3, 'ME303', 'Machine Design'),
('ME022', 'Ethan Rodriguez', 'ME', 3, 'ME303', 'Machine Design'),
('ME023', 'Isabella Martinez', 'ME', 3, 'ME303', 'Machine Design'),
('ME024', 'Mason Taylor', 'ME', 3, 'ME303', 'Machine Design'),
('ME025', 'Mia Anderson', 'ME', 3, 'ME303', 'Machine Design'),
('ME026', 'Noah Thomas', 'ME', 3, 'ME303', 'Machine Design'),
('ME027', 'Charlotte Jackson', 'ME', 3, 'ME303', 'Machine Design'),
('ME028', 'Liam White', 'ME', 3, 'ME303', 'Machine Design'),
('ME029', 'Harper Harris', 'ME', 3, 'ME303', 'Machine Design'),
('ME030', 'Evelyn Clark', 'ME', 3, 'ME303', 'Machine Design'),

-- CE Students - Structural Analysis (10 students)
('CE001', 'Alexander Lee', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE002', 'Sofia Turner', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE003', 'Benjamin Moore', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE004', 'Avery Lewis', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE005', 'Sebastian Hall', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE006', 'Evelyn Young', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE007', 'Jack King', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE008', 'Abigail Wright', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE009', 'Owen Lopez', 'CE', 3, 'CE301', 'Structural Analysis'),
('CE010', 'Elizabeth Hill', 'CE', 3, 'CE301', 'Structural Analysis'),

-- CE Students - Transportation Engineering (10 students)
('CE011', 'Daniel Scott', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE012', 'Sofia Green', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE013', 'Joseph Adams', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE014', 'Avery Baker', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE015', 'Christopher Gonzalez', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE016', 'Madison Nelson', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE017', 'Andrew Carter', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE018', 'Evelyn Mitchell', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE019', 'Joshua Perez', 'CE', 3, 'CE302', 'Transportation Engineering'),
('CE020', 'Abigail Roberts', 'CE', 3, 'CE302', 'Transportation Engineering'),

-- CE Students - Geotechnical Engineering (10 students)
('CE021', 'Nathan Turner', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE022', 'Sofia Phillips', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE023', 'Samuel Campbell', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE024', 'Victoria Parker', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE025', 'David Evans', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE026', 'Grace Edwards', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE027', 'Jonathan Collins', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE028', 'Chloe Stewart', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE029', 'Ryan Morris', 'CE', 3, 'CE303', 'Geotechnical Engineering'),
('CE030', 'Zoe Rogers', 'CE', 3, 'CE303', 'Geotechnical Engineering');

-- Insert sample classrooms with different configurations
INSERT INTO classrooms (classroom_number, block, floor, capacity, seat_type) VALUES
('101', 'Block A', 'First Floor', 30, '3-seater'),
('102', 'Block A', 'First Floor', 45, '5-seater'),
('201', 'Block A', 'Second Floor', 60, 'mixed'),
('202', 'Block A', 'Second Floor', 75, '5-seater'),
('301', 'Block B', 'Third Floor', 90, 'mixed'),
('302', 'Block B', 'Third Floor', 60, '3-seater'),
('401', 'Block C', 'Fourth Floor', 120, '5-seater'),
('402', 'Block C', 'Fourth Floor', 45, '3-seater');

-- Insert sample exam session
INSERT INTO exam_sessions (exam_type, subject_name, subject_code, exam_date, exam_time) VALUES
('internal', 'Data Structures', 'CS301', '2024-12-27', '08:30:00'),
('semester_end', 'Database Management', 'CS302', '2024-12-30', '09:00:00'),
('internal', 'Machine Learning', 'AI301', '2024-12-28', '10:00:00'),
('semester_end', 'Digital Electronics', 'EC301', '2024-12-31', '14:00:00');

-- Create indexes for better performance
CREATE INDEX idx_students_branch ON students(branch);
CREATE INDEX idx_students_usn ON students(usn);
CREATE INDEX idx_students_subject ON students(subject_code);
CREATE INDEX idx_seat_assignments_arrangement ON seat_assignments(seating_arrangement_id);
CREATE INDEX idx_seat_assignments_student ON seat_assignments(student_id);
CREATE INDEX idx_seat_assignments_bench ON seat_assignments(bench_number);