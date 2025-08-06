import React from 'react';

function StudentList({ students }) {
  return (
    <ul className="list-group">
      {students.length === 0 ? (
        <li className="list-group-item text-muted">No students found</li>
      ) : (
        students.map((student) => (
          <li key={student.id} className="list-group-item">
            {student.name} - {student.subject}
          </li>
        ))
      )}
    </ul>
  );
}

export default StudentList;
