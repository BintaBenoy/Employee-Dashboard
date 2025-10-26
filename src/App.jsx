// src/App.jsx

import React from 'react';
// Use NavLink for active link highlighting
import { Routes, Route, NavLink } from 'react-router-dom';
import EmployeeDashboard from './components/EmployeeDashboard';
import EmployeeForm from './components/EmployeeForm';

function App() {
  return (
    <>
      {/* Navbar using Bootstrap */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">
            <i className="bi bi-person-workspace me-2"></i>
            Employee App
          </NavLink>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                {/* Use NavLink for Home */}
                <NavLink 
                  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} 
                  to="/"
                >
                  <i className="bi bi-house-door me-1"></i>
                  Home/Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                {/* Use NavLink for Form */}
                <NavLink 
                  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} 
                  to="/employee-form"
                >
                  <i className="bi bi-file-earmark-person me-1"></i>
                  Employee Form
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <div className="container mt-4">
        {/* Define your routes */}
        <Routes>
          <Route path="/" element={<EmployeeDashboard />} />
          <Route path="/employee-form" element={<EmployeeForm />} />
        </Routes>
      </div>
    </>
  );
}

export default App;