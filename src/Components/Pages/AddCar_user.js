import React, { useState } from 'react';
import '../Style/AddCar_user.css';

function AddCar() {
  const [carData, setCarData] = useState({
    name: '',
    brand: '',
    registrationNumber: '',
    seatingCapacity: '',
    rentPerDay: '',
    fuelType: '',
    transmission: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCarData({ ...carData, [name]: value });
  };

  const handleImageChange = (e) => {
    setCarData({ ...carData, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Car Data:', carData);

    // 👇 FormData for file upload
    const formData = new FormData();
    for (let key in carData) {
      formData.append(key, carData[key]);
    }

    // 🔥 API call example:
    /*
    fetch('/api/addCar', {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        alert('Car Added Successfully!');
      })
      .catch(err => console.log(err));
    */

    alert('Car Added Successfully!');
  };

  return (
    <div className="add-car-container">
      <h2>Add Car</h2>
      <form onSubmit={handleSubmit} className="car-form">
        <div className="form-group">
          <label>Car Name:</label>
          <input
            type="text"
            name="name"
            value={carData.name}
            onChange={handleChange}
            placeholder="Enter Car Name"
            required
          />
        </div>

        <div className="form-group">
          <label>Car Brand:</label>
          <input
            type="text"
            name="brand"
            value={carData.brand}
            onChange={handleChange}
            placeholder="Enter Brand"
            required
          />
        </div>

        <div className="form-group">
          <label>Registration Number:</label>
          <input
            type="text"
            name="registrationNumber"
            value={carData.registrationNumber}
            onChange={handleChange}
            placeholder="Enter Registration Number"
            required
          />
        </div>

        <div className="form-group">
          <label>Seating Capacity:</label>
          <input
            type="number"
            name="seatingCapacity"
            value={carData.seatingCapacity}
            onChange={handleChange}
            placeholder="Enter Seating Capacity"
            required
          />
        </div>

        <div className="form-group">
          <label>Rent Per Day (₹):</label>
          <input
            type="number"
            name="rentPerDay"
            value={carData.rentPerDay}
            onChange={handleChange}
            placeholder="Enter Rent Per Day"
            required
          />
        </div>

        <div className="form-group">
          <label>Fuel Type:</label>
          <select
            name="fuelType"
            value={carData.fuelType}
            onChange={handleChange}
            required
          >
            <option value="">Select Fuel Type</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
          </select>
        </div>

        <div className="form-group">
          <label>Transmission:</label>
          <select
            name="transmission"
            value={carData.transmission}
            onChange={handleChange}
            required
          >
            <option value="">Select Transmission</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>
        </div>

        <div className="form-group">
          <label>Upload Car Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Car
        </button>
      </form>
    </div>
  );
}

export default AddCar;
