import React, { createContext, useContext, useState } from 'react';

const ExamDataContext = createContext();

export const useExamData = () => {
  const context = useContext(ExamDataContext);
  if (!context) {
    throw new Error('useExamData must be used within an ExamDataProvider');
  }
  return context;
};

export const ExamDataProvider = ({ children }) => {
  const [examData, setExamData] = useState({
    examType: '',
    classroomNumber: '',
    branch1: '',
    subject1: '',
    startingUSN1: '',
    branch2: '',
    subject2: '',
    startingUSN2: '',
    rows: '',
    columns: '',
    seatType: '',
    seatingArrangement: [],
    examDate: '',
    examTime: '',
    block: ''
  });

  const updateExamData = (newData) => {
    setExamData(prevData => ({
      ...prevData,
      ...newData
    }));
  };

  const clearExamData = () => {
    setExamData({
      examType: '',
      classroomNumber: '',
      branch1: '',
      subject1: '',
      startingUSN1: '',
      branch2: '',
      subject2: '',
      startingUSN2: '',
      rows: '',
      columns: '',
      seatType: '',
      seatingArrangement: [],
      examDate: '',
      examTime: '',
      block: ''
    });
  };

  const value = {
    examData,
    updateExamData,
    clearExamData
  };

  return (
    <ExamDataContext.Provider value={value}>
      {children}
    </ExamDataContext.Provider>
  );
};
