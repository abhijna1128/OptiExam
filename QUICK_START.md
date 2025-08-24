# Exam Management System - Quick Start Guide

## 🚀 What's New

Your exam management system now supports:

### **4 Branches with 30+ Students Each:**
- **CSE**: CS301, CS302, CS303 (30 students)
- **ECE**: EC301, EC302, EC303 (30 students)  
- **ME**: ME301, ME302, ME303 (30 students)
- **CE**: CE301, CE302, CE303 (30 students)

### **Smart Seating Allocation:**
- **Internal Exam**: Same branch, different subjects
- **External Exam**: Different branches
- **3-Seater Benches**: 2 students with different subjects
- **5-Seater Benches**: 2 students with same subject
- **Print Grid**: Professional seating arrangement export

## 📋 Setup Instructions

### 1. Database Setup
```bash
# Run the SQL script to create database and sample data
mysql -u your_username -p < backend/sql_table.sql
```

### 2. Backend Setup
```bash
cd Exam-management/backend
npm install
npm start
```
Backend will run on: `http://localhost:3000`

### 3. Frontend Setup
```bash
cd Exam-management
npm install
npm start
```
Frontend will run on: `http://localhost:3001`

## 🎯 How to Use

### **Step 1: Login**
- Go to `http://localhost:3001/authnew`
- Login with admin credentials

### **Step 2: Select Exam Type**
- From Admin Dashboard, click "Select Exam Type"
- Choose:
  - **Internal Exam**: Same branch, different subjects
  - **External Exam**: Different branches

### **Step 3: Configure Seating**
- Fill in exam details (date, time, classroom)
- Select branches and subjects
- Choose seat type (3-seater or 5-seater)
- Click "Generate Seating Arrangement"

### **Step 4: Print Grid**
- After generating seating, click "Print Grid"
- Professional seating arrangement will open in new window
- Print or save as PDF

## 🔧 API Endpoints

### Available Endpoints:
- `GET /api/classrooms` - Get all classrooms
- `GET /api/students` - Get all students
- `GET /api/seating/subjects` - Get all subjects
- `GET /api/seating/students?subject_code=CS301` - Get students by subject
- `POST /api/seating/allocate-seats` - Generate seating arrangement

## 📊 Database Structure

### Tables:
- `students` - Student information with USN, branch, subjects
- `classrooms` - Classroom configuration
- `exam_sessions` - Exam details
- `seating_arrangements` - Generated seating data
- `seat_assignments` - Individual seat assignments

## 🎨 Features

### **Smart Allocation Rules:**
- **3-Seater**: Different subjects (prevents cheating)
- **5-Seater**: Same subject (efficient space usage)
- **Mixed Classrooms**: Support for both bench types

### **Professional Output:**
- Print-ready seating grid
- Student USN and name display
- Subject-wise color coding
- Absentee tracking section

### **User Experience:**
- Modern UI with gradients
- Responsive design
- Real-time validation
- Success/error notifications

## 🐛 Troubleshooting

### Common Issues:

1. **Database Connection Error**
   - Check MySQL is running
   - Verify credentials in `backend/config/db.js`

2. **Port Conflicts**
   - Backend: Port 3000
   - Frontend: Port 3001
   - Ensure no other services using these ports

3. **API Errors**
   - Check backend is running
   - Verify API endpoints in browser console

4. **No Students Found**
   - Run the SQL script to populate sample data
   - Check subject codes match exactly

## 📝 Sample Data

The system comes with 120+ sample students:
- 30 students per branch
- 3 subjects per branch
- Realistic USN patterns (CSE001, ECE001, etc.)

## 🚀 Next Steps

1. **Customize Subjects**: Modify `sql_table.sql` to add your subjects
2. **Add More Students**: Insert additional student records
3. **Configure Classrooms**: Add your actual classroom data
4. **Style Customization**: Modify CSS files for your branding

## 📞 Support

If you encounter any issues:
1. Check browser console for errors
2. Verify database connection
3. Ensure all dependencies are installed
4. Check port availability

---

**Happy Exam Management! 🎓**

