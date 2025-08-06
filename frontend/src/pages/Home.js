
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login'); 
  };
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-gradient bg-light">
      <div
        className="text-center p-5 shadow-lg rounded"
        style={{
          background: 'linear-gradient(to right, #f8f9fa, #e9ecef)',
          width: '100%',
          maxWidth: '500px',
        }}
      >
         <h1 className="display-5 fw-bold mb-3" style={{ color: '#007bff' }}>
           Welcome to Your Student Management System
        </h1>
        
        <p className="lead mb-4 text_muted">
          Manage your students effortlessly. Please login to continue.
        </p>
        <button onClick={handleLoginClick} className="btn btn-primary btn-lg px-4">Login</button>
      </div>
    </div>
  );
}

export default Home;
