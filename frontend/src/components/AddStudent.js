import React, { useState } from 'react';
import axios from 'axios';

function AddStudent() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState('');
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('course_id', courseId);
  

    try {
      await axios.post("http://localhost:5000/api/student/students", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert("Student added successfully");
      setName('');
      setEmail('');
      setCourseId('');
    } catch (err) {
      alert("Error adding student");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Add Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control"
            value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control"
            value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Course ID</label>
          <input type="number" className="form-control"
            value={courseId} onChange={e => setCourseId(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-success">Add</button>
      </form>
    </div>
  );
}

export default AddStudent;
