import React, { useState } from 'react';
import '../Style/AddBranch_user.css';

function AddBranch() {
  const [branchData, setBranchData] = useState({
    name: '',
    location: '',
    contact: '',
    email: '',
    openingHours: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranchData({ ...branchData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Branch Data:', branchData);
    alert("Branch Added Successfully!");
    // API call yaha se kar sakte ho
    // fetch('/api/addBranch', {method: 'POST', body: JSON.stringify(branchData) ...})
  };

  return (
    <div className="add-branch-container">
      <h2>Add Branch </h2>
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
            name="openingHours"
            value={branchData.openingHours}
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
