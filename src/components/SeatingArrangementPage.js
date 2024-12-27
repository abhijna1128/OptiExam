import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SeatingArrangementPage = () => {
  const [seatingData, setSeatingData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeatingData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/seating/seatingArrangement');
        const data = response.data;

        // Ensure data is structured as expected
        if (Array.isArray(data.seatingArrangement)) {
          setSeatingData(data.seatingArrangement);  // Set seating arrangement data if it's an array
        } else {
          console.error('Seating arrangement data is not an array:', data);
        }
      } catch (error) {
        console.error('Error fetching seating data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSeatingData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h3>Seating Arrangement</h3>
      {seatingData.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Row</th>
              <th>Seat 1 (Student 1)</th>
              <th>Seat 2 (Student 2)</th>
            </tr>
          </thead>
          <tbody>
            {seatingData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((bench, benchIndex) => (
                  <td key={benchIndex}>
                    {bench ? (
                      <>
                        <div>Student 1: {bench.student1.name}</div>
                        <div>Student 2: {bench.student2.name}</div>
                      </>
                    ) : (
                      <div>No students</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>No seating arrangement data available.</div>
      )}
    </div>
  );
};

export default SeatingArrangementPage;
