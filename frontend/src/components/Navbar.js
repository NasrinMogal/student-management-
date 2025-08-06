import React from 'react';
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-info px-4">
      <a className="navbar-brand text-dark" href="/">Student Management</a>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">

          <li className="nav-item">
            <a className="nav-link text-dark" href="/dashboard">Dashboard</a>
          </li>
          <li className="nav-item ">
            <a className="nav-link text-dark" href="/add-student">Add Student</a>
          </li>
          <li className="nav-item">
           <a className="nav-link nav-link text-dark" href="/add-course">Add Course</a>
         </li>
         <li className="nav-item">
           <a className="nav-link nav-link text-dark" href="/courses">Course List</a>
         </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;