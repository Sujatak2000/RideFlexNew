import React, { useState } from 'react';
import axios from 'axios';
import '../Style/AddBranch.css';

function AddBranch() {
  const [branchData, setBranchData] = useState({
    name: '',
    location: '',
    contact: '',
    email: '',
    open_hours: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranchData({ ...branchData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/api/branches/', branchData);
      alert("Branch Added Successfully!");
      setBranchData({
        name: '',
        location: '',
        contact: '',
        email: '',
        open_hours: ''
      });
    } catch (err) {
      console.error('Error adding branch:', err);
      alert("Failed to add branch!");
    }
  };

  return (
    <div className="add-branch-container">
      <h2>Add Branch</h2>
      <form onSubmit={handleSubmit} className="branch-form">
        <div className="form-group">
          <label>Branch Name:</label>
          <input
            type="text"
            name="name"
            value={branchData.name}
            onChange={handleChange}
            placeholder="Enter Branch Name"
            required
          />
        </div>

        <div className="form-group">
          <label>Location:</label>
          <input
            type="text"
            name="location"
            value={branchData.location}
            onChange={handleChange}
            placeholder="Enter Location"
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Number:</label>
          <input
            type="tel"
            name="contact"
            value={branchData.contact}
            onChange={handleChange}
            placeholder="Enter Contact Number"
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={branchData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            required
          />
        </div>

        <div className="form-group">
          <label>Opening Hours:</label>
          <input
            type="text"
            name="open_hours"
            value={branchData.open_hours}
            onChange={handleChange}
            placeholder="e.g. 9AM - 9PM"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Branch
        </button>
      </form>
    </div>
  );
}

export default AddBranch;
