import React, { useState } from 'react';
import './AdminDashboard.css';
import { Link, Outlet } from 'react-router-dom';

const AdminDashboard = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };


  return (
    <div className={`d-flex ${isCollapsed ? 'sidebar-collapsed' : ''}`} id="wrapper">
      
      {/* Sidebar */}
      <nav id="sidebar" className="bg-dark text-white">
        <div className="sidebar-header d-flex align-items-center justify-content-between p-3">
          <h4 className={`mb-0 fw-bold ${isCollapsed ? 'd-none' : 'd-block'}`}>AdminPanel</h4>
          <button className="btn btn-link text-white p-0" onClick={toggleSidebar}>
            <i className={`bi ${isCollapsed ? 'bi-text-indent-left' : 'bi-text-indent-right'} fs-4`}></i>
          </button>
        </div>

        <ul className="list-unstyled components px-2 mt-4">
          <li className="nav-item active">
            <Link to="" className="nav-link d-flex align-items-center p-3 rounded mb-2">
              <i className="bi bi-people me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Manage leraner</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="" className="nav-link d-flex align-items-center p-3 rounded mb-2">
              <i className="bi bi-layers me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Manage Trainer</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="" className="nav-link d-flex align-items-center p-3 rounded mb-2">
              <i className="bi bi-layers me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Manage Content</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="" className="nav-link d-flex align-items-center p-3 rounded mb-2">
              <i className="bi bi-layers me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Message</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="" className="nav-link d-flex align-items-center p-3 rounded mb-2">
              <i className="bi bi-shield-lock me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Change Password</span>
            </Link>
          </li>
          <li className="nav-item mt-auto">
            <button className="btn nav-link text-danger d-flex align-items-center p-3 rounded w-100 mb-2 border-0 bg-transparent">
              <i className="bi bi-box-arrow-right me-3 fs-5"></i>
              <span className={isCollapsed ? 'd-none' : 'd-block'}>Logout</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* Main Content */}
      <div id="content" className="w-100">
        
        {/* Top Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
          <div className="container-fluid">
            <span className="navbar-brand fw-bold text-muted">Dashboard Overview</span>
            <div className="d-flex align-items-center">
              <div className="dropdown">
                <img 
                  src="" 
                  className="rounded-circle border cursor-pointer" 
                  alt="admin" 
                  data-bs-toggle="dropdown"
                />
                <span className="ms-2 d-none d-md-inline fw-semibold text-dark">Admin User</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Dashboard Cards */}
      <Outlet/>

      </div>
    </div>
  );
};

export default AdminDashboard;