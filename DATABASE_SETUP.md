# Database Setup Guide

## Prerequisites
- MySQL Server installed and running
- Node.js and npm installed

## Step 1: Database Setup

1. **Open MySQL Command Line or MySQL Workbench**

2. **Run the SQL script** to create the database and tables:
   ```sql
   -- Copy and paste the contents of backend/sql_table.sql
   -- This will create:
   -- - exam_management database
   -- - students table with sample data
   -- - classrooms table with sample data
   -- - exam_sessions table
   -- - seating_arrangements table
   -- - seat_assignments table
   ```

3. **Verify the database was created**:
   ```sql
   USE exam_management;
   SHOW TABLES;
   SELECT COUNT(*) FROM students;
   SELECT COUNT(*) FROM classrooms;
   ```

## Step 2: Database Configuration

1. **Update database credentials** in `backend/config/db.js`:
   ```javascript
   const pool = mysql.createPool({
     host: 'localhost',
     user: 'root',
     password: 'YOUR_MYSQL_PASSWORD', // Update this
     database: 'exam_management',
     waitForConnections: true,
     connectionLimit: 10,
     queueLimit: 0
   });
   ```

## Step 3: Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the backend server**:
   ```bash
   npm start
   ```
   The server should start on port 3000

## Step 4: Frontend Setup

1. **Navigate to the main project directory**:
   ```bash
   cd ..
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the frontend** (in a new terminal):
   ```bash
   set PORT=3001 && npm start
   ```
   The frontend should start on port 3001

## Step 5: Testing the System

1. **Open your browser** and go to `http://localhost:3001`

2. **Test the seating arrangement**:
   - Fill in the form with:
     - Classroom Number: `101`
     - Branch 1: `CSE`
     - Subject 1: `Data Structures`
     - Rows: `5`
     - Columns: `6`
   - Click "Generate Seating Arrangement"
   - You should see real student data from the database

## Database Schema Overview

### Tables Created:

1. **students** - Stores student information
   - id, usn, student_name, branch, semester, email, phone

2. **classrooms** - Stores classroom information
   - id, classroom_number, block, floor, capacity, seat_type

3. **exam_sessions** - Stores exam session details
   - id, exam_type, subject_name, exam_date, exam_time

4. **seating_arrangements** - Stores seating arrangement metadata
   - id, exam_session_id, classroom_id, rows_count, columns_count

5. **seat_assignments** - Stores individual seat assignments
   - id, seating_arrangement_id, student_id, seat_number, usn, student_name, branch

## Sample Data Included

The SQL script includes:
- 20 sample students (10 CSE, 10 AIML)
- 5 sample classrooms
- 2 sample exam sessions

## Troubleshooting

### Common Issues:

1. **"ER_ACCESS_DENIED_ERROR"**
   - Check your MySQL password in `backend/config/db.js`

2. **"ECONNREFUSED"**
   - Make sure MySQL server is running
   - Check if the database name is correct

3. **"Table doesn't exist"**
   - Run the SQL script again
   - Check if you're using the correct database

4. **Port conflicts**
   - Backend runs on port 3000
   - Frontend runs on port 3001
   - Make sure these ports are available

### Adding More Students

To add more students to the database:

```sql
INSERT INTO students (usn, student_name, branch, semester) VALUES
('CSE011', 'New Student Name', 'CSE', 3),
('AIML011', 'Another Student', 'AIML', 3);
```

### Adding More Classrooms

```sql
INSERT INTO classrooms (classroom_number, block, floor, capacity, seat_type) VALUES
('103', 'Block A', 'First Floor', 30, '3-seater');
```

## API Endpoints

- `POST /api/seating/allocate-seats` - Create seating arrangement
- `GET /api/seating/arrangements` - Get all arrangements
- `GET /api/seating/arrangement/:id` - Get specific arrangement

## Data Flow

1. **Frontend** sends form data to backend
2. **Backend** queries students from database
3. **Backend** creates seating arrangement
4. **Backend** stores arrangement in database
5. **Frontend** receives and displays real data
