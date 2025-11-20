import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Style/AddCar.css'; // Your CSS file

function AddCar() {
  const [carData, setCarData] = useState({
    branch: '',
    car_number: '',
    brand: '',
    model: '',
    seating_capacity: '',
    rent_per_day: '',
    is_available: true,
  });

  const [image, setImage] = useState(null); // New state for image
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/branches/');
        
        setBranches(res.data);
      } catch (err) {
        console.error('Error fetching branches:', err);
      }
    };

    fetchBranches();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCarData({
      ...carData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let key in carData) {
      formData.append(key, carData[key]);
    }
    formData.append('image', image); // Append image separately

    try {
      await axios.post('http://127.0.0.1:8000/cars/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Car added successfully!');
      setCarData({
        branch: '',
        car_number: '',
        brand: '',
        model: '',
        seating_capacity: '',
        rent_per_day: '',
        is_available: true,
      });
      setImage(null);
    } catch (error) {
      console.error('Error adding car:', error);
      alert('Failed to add car');
    }
  };

  return (
    <div className="add-car-container">
      <h2>Add Car</h2>
      <form onSubmit={handleSubmit} className="car-form">
        <div className="form-group">
          <label>Branch:</label>
          <select
            name="branch"
            value={carData.branch}
            onChange={handleChange}
            required
          >
            <option value="">Select Branch</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Car Number:</label>
          <input
            type="text"
            name="car_number"
            value={carData.car_number}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Brand:</label>
          <input
            type="text"
            name="brand"
            value={carData.brand}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Model:</label>
          <input
            type="text"
            name="model"
            value={carData.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Seating Capacity:</label>
          <input
            type="number"
            name="seating_capacity"
            value={carData.seating_capacity}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Rent Per Day:</label>
          <input
            type="number"
            step="0.01"
            name="rent_per_day"
            value={carData.rent_per_day}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Car Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="is_available"
              checked={carData.is_available}
              onChange={handleChange}
            />
            Available
          </label>
        </div>

        <button type="submit" className="submit-btn">
          Add Car
        </button>
      </form>
    </div>
  );
}

export default AddCar;
