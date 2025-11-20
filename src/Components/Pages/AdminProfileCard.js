import React, { useState } from 'react';
import AdminProfile from './AdminProfile';
import '../Style/AdminProfileCard.css'; // Sidebar styles

const adminData = {
  name: "Sujata Kankde",
  email: "admin@example.com",
  phone: "9876543210",
  role: "Administrator",
  avatar: "https://via.placeholder.com/150",
  joiningDate: "2021-01-15",
  lastLogin: "2025-07-07 14:30",
  address: "123, Admin Street, City, Country"
};

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch(activeSection) {
      case 'adminProfile':
        return <AdminProfile admin={adminData} />;
      case 'manageBranch':
        return <div>Manage Branch Content</div>;
      case 'manageCar':
        return <div>Manage Car Content</div>;
      default:
        return <div>Welcome to Admin Dashboard</div>;
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="sidebar">
        <h1>RideFlex</h1>
        <ul>
          <li onClick={() => setActiveSection('dashboard')}>Admin Dashboard</li>
          <li>
            Manage Branch
            <ul>
              <li onClick={() => setActiveSection('addBranch')}>Add Branch</li>
              <li onClick={() => setActiveSection('viewBranch')}>View Branch</li>
            </ul>
          </li>
          <li>
            Manage Car
            <ul>
              <li onClick={() => setActiveSection('addCar')}>Add Car</li>
              <li onClick={() => setActiveSection('viewCar')}>View Car</li>
            </ul>
          </li>
          <li>
            Profile
            <ul>
              <li onClick={() => setActiveSection('adminProfile')}>Admin Profile</li>
              <li onClick={() => setActiveSection('staffProfile')}>Staff Profile</li>
              <li onClick={() => setActiveSection('userProfile')}>User Profile</li>
            </ul>
          </li>
          <li>Booking</li>
          <li>Payment</li>
          <li className="logout">Logout</li>
        </ul>
      </nav>
      <main className="content-area">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;
