import React, { useEffect, useState } from 'react';
import axios from 'axios';


function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
   
         axios.get("http://localhost:5000/api/student/students") 
         .then(res => setStudents(res.data))
         .catch(err => console.error(err));
        }, [] );

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Student List</h2>
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={index}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;