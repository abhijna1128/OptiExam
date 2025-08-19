# 🎓 Exam Seating Management System

A comprehensive web-based application designed to streamline and automate the process of managing exam seating arrangements for educational institutions. This system provides an intuitive interface for administrators to efficiently allocate seats, manage student data, and generate seating charts for various examination types.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎯 Core Functionality
- **Student Management**: Add, edit, and manage student information with USN tracking
- **Course Management**: Organize courses and subjects for examination
- **Room Management**: Configure classrooms with customizable seating layouts
- **Seat Allocation**: Automated and manual seat assignment algorithms
- **Exam Type Selection**: Support for internal exams, university exams, and practical exams
- **Real-time Updates**: Live seat availability and allocation status

### 📊 Administrative Features
- **Admin Dashboard**: Comprehensive overview of all examinations
- **Calendar Integration**: Visual scheduling with calendar view
- **USN Table Management**: Track student registration numbers
- **Seating Arrangements**: Generate and print seating charts
- **Room Configuration**: Set up classroom layouts (3-seater, 5-seater arrangements)
- **Bulk Operations**: Import/export student and course data

### 🎨 User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Seat Selection**: Visual seat picker for manual allocation
- **Color-coded Status**: Different colors for occupied, available, and reserved seats
- **Search & Filter**: Quick find students, courses, or rooms
- **Print-friendly Views**: Optimized printing for seating charts

## 🛠 Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **React Bootstrap** - UI components
- **Axios** - HTTP client
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Development Tools
- **NPM** - Package manager
- **VS Code** - IDE
- **Git** - Version control

## 📁 Project Structure

```
Exam-management/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── Controller/
│   │   ├── seatAllocationController.js
│   │   ├── seatingController.js
│   │   ├── SeatingController1.js
│   │   └── seatingController.js
│   ├── models/
│   │   ├── Seating.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── internalExam.js
│   │   ├── seatingManagement.js
│   │   └── seatingRoutes.js
│   ├── server.js
│   ├── package.json
│   └── sql_table.sql
├── src/
│   ├── components/
│   │   ├── AdminDashboard.js
│   │   ├── authnew.js
│   │   ├── CalendarView.js
│   │   ├── Details.js
│   │   ├── ExamScheduling.js
│   │   ├── HomePage.js
│   │   ├── RoomManagement.js
│   │   ├── SeatingAllocation.js
│   │   ├── SeatingArrangement.js
│   │   ├── SeatingManagement.js
│   │   ├── SeatSelector.js
│   │   ├── SelectExamType.js
│   │   └── USNTable.js
│   ├── App.js
│   └── index.js
├── public/
├── package.json
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- NPM or Yarn

### Backend Setup
```bash
# Navigate to backend directory
cd Exam-management/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure database connection in .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=exam_db
DB_PORT=3306

# Create database
mysql -u root -p < sql_table.sql

# Start backend server
npm start
```

### Frontend Setup
```bash
# Navigate to frontend directory
cd Exam-management

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

## 📖 Usage

### 1. Initial Setup
1. Create admin account through registration page
2. Configure classroom layouts in room management
3. Add courses and subjects
4. Import student data with USN numbers

### 2. Creating Exam Schedule
1. Navigate to "Select Exam Type"
2. Choose exam type (Internal/University/Practical)
3. Select courses and date
4. Configure room assignments

### 3. Seat Allocation Process
1. **Automatic Allocation**: System assigns seats based on capacity
2. **Manual Allocation**: Use visual seat selector for specific assignments
3. **Bulk Operations**: Import allocation data from CSV

### 4. Generate Reports
1. View seating arrangements by room
2. Print individual room charts
3. Export student seating lists
4. Generate attendance sheets

## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login
- `POST /api/logout` - User logout

### Student Management
- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Course Management
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Add new course
- `PUT /api/courses/:id` - Update course

### Seating Management
- `GET /api/seating/arrangements` - Get all seating arrangements
- `POST /api/seating/allocate` - Allocate seats for exam
- `GET /api/seating/room/:roomId` - Get seating for specific room
- `PUT /api/seating/update` - Update seat allocation

### Room Configuration
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Add new room
- `PUT /api/rooms/:id` - Update room layout

## 🗄 Database Schema

### Core Tables
- **Students** - Student information with USN
- **Courses** - Course/subject details
- **Classrooms** - Room configuration and capacity
- **Users** - System user accounts

### Seating Tables
- **Seating** - Seat allocation records
- **ClassroomSeatAllocation** - Detailed seat assignments
- **StudentCourses** - Student-course enrollment mapping

### Relationships
- Students ↔ Courses (Many-to-Many)
- Classrooms ↔ Courses (Many-to-Many)
- Students ↔ Seats (One-to-Many)

## 📸 Screenshots

### Dashboard Overview
![Dashboard](screenshots/dashboard.png)
*Comprehensive view of all examinations and statistics*

### Seat Selection Interface
![Seat Selector](screenshots/seat-selector.png)
*Interactive seat picker with color-coded status*

### Room Configuration
![Room Setup](screenshots/room-config.png)
*Configure classroom layouts and seating arrangements*

### Seating Chart
![Seating Chart](screenshots/seating-chart.png)
*Printable seating arrangement for invigilators*

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint configuration
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 🐛 Bug Reports & Feature Requests

Please use GitHub Issues to report bugs or request features:
- **Bug Report**: Include steps to reproduce, expected vs actual behavior
- **Feature Request**: Describe the feature and its use case
- **Security Issues**: Email directly to maintainers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Lead Developer** - System architecture and backend
- **Frontend Developer** - UI/UX design and React components
- **Database Designer** - Schema design and optimization

## 🙏 Acknowledgments

- Special thanks to the academic institutions for requirements gathering
- React Bootstrap team for excellent UI components
- MySQL community for database support


Made with ❤️ for educational institutions worldwide
