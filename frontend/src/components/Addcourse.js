import React, { useState } from "react";
import axios from "axios";

const AddCourse = () => {
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [marks, setMarks] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/course", {
        student_id: studentId,  // ✅ lowercase "student_id"
        subject: subject,
        marks: marks,
      });
      setMessage("Course added successfully!");
      setStudentId("");
      setSubject("");
      setMarks("");
    } catch (err) {
      console.error("Error adding course:", err);
      setMessage("Error adding course");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-primary">Add Course</h2>
      <form onSubmit={handleSubmit} className="shadow p-4 bg-light rounded">
        <div className="mb-3">
          <label className="form-label">Student ID</label>
          <input
            type="text"
            className="form-control"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Subject</label>
          <input
            type="text"
            className="form-control"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Marks</label>
          <input
            type="number"
            className="form-control"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">Add Course</button>
        {message && <p className="mt-3 text-info">{message}</p>}
      </form>
    </div>
  );
};

export default AddCourse;
