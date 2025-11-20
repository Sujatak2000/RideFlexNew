import React, { useEffect, useState } from 'react';
import '../Style/ViewCar_user.css';

function ViewCar() {
  const [cars, setCars] = useState([]);

  // 👇 Dummy Data (Backend se fetch karne ke jagah)
  useEffect(() => {
    const dummyCars = [
      {
        id: 1,
        name: 'Swift Dzire',
        brand: 'Maruti',
        registrationNumber: 'MH12AB1234',
        seatingCapacity: 4,
        rentPerDay: 1500,
        fuelType: 'Petrol',
        transmission: 'Manual',
        image: 'https://via.placeholder.com/100'
      },
      {
        id: 2,
        name: 'Hyundai Creta',
        brand: 'Hyundai',
        registrationNumber: 'MH14XY5678',
        seatingCapacity: 5,
        rentPerDay: 2500,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        image: 'https://via.placeholder.com/100'
      },
      // More cars
    ];

    setCars(dummyCars);

    // ✅ If fetching from backend:
    /*
    fetch('/api/getCars')
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.log(err));
    */
  }, []);

  return (
    <div className="view-car-container">
      <h2>View Cars</h2>
      <table className="car-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Car Name</th>
            <th>Brand</th>
            <th>Reg No.</th>
            <th>Seating</th>
            <th>Rent/Day (₹)</th>
            <th>Fuel</th>
            <th>Transmission</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {cars.length > 0 ? (
            cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.name}</td>
                <td>{car.brand}</td>
                <td>{car.registrationNumber}</td>
                <td>{car.seatingCapacity}</td>
                <td>{car.rentPerDay}</td>
                <td>{car.fuelType}</td>
                <td>{car.transmission}</td>
                <td>
                  <img
                    src={car.image}
                    alt={car.name}
                    className="car-image"
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No Cars Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewCar;
