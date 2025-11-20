
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/Dashboard.css';
import { useNavigate } from 'react-router-dom'; // already imported

function Dashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    availableCars: 0,
    bookedCars: 0,
    revenue: 0,
  });

  const [availableCars, setAvailableCars] = useState([]);
  const [bookedCars, setBookedCars] = useState([]);

  const navigate = useNavigate(); // 👈 yeh line active karo

  useEffect(() => {
    fetchStats();
    fetchAvailableCars();
    fetchBookedCars();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/dashboard-stats/');
      const data = response.data;
      setStats({
        totalCars: data.total_cars,
        availableCars: data.available_cars,
        bookedCars: data.booked_cars,
        // revenue: data.revenue,
      });
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    }
  };

  const fetchAvailableCars = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/available-cars/');
      setAvailableCars(response.data);
    } catch (error) {
      console.error('Failed to fetch available cars:', error);
    }
  };

  const fetchBookedCars = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/booked-cars/');
      setBookedCars(response.data);
    } catch (error) {
      console.error('Failed to fetch booked cars:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Car Rental Dashboard</h2>
        <div className="dashboard-actions">
          {/* ✅ Navigate to AddCar and ViewCar components */}
          <button className="btn-primary" onClick={() => navigate('/adminDashboard/car/add')}>
            Add New Vehicle
          </button>
          <button className="btn-secondary" onClick={() => navigate('/adminDashboard/booking')}>
            View All Bookings
          </button>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card"><h3>Total Cars</h3><p>{stats.totalCars}</p></div>
        <div className="stat-card"><h3>Available</h3><p>{stats.availableCars}</p></div>
        <div className="stat-card"><h3>Booked</h3><p>{stats.bookedCars}</p></div>
        {/* <div className="stat-card"><h3>Revenue</h3><p>${stats.revenue}</p></div> */}
      </div>

      <div className="dashboard-content">
        <section className="cars-section">
          <h3>Available Vehicles</h3>
          <div className="cars-grid">
            {availableCars.map((car) => (
              <div key={car.id} className="car-card">
                <div className="car-image-placeholder">
                  <img src={`http://localhost:8000${car.image}`} alt={car.model} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                </div>
                <div className="car-details">
                  <h4>{car.model}</h4>
                  <p>Type: {car.type}</p>
                  <p>Price: ₹{car.rent_per_day}/day</p>
                  <p className="availability available">Available</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cars-section">
        <h3>Booked Vehicles</h3>
        <div className="cars-grid">
            {[...new Map(bookedCars.map(car => [car.id, car])).values()].map((car) => (
            <div key={car.id} className="car-card">
                <div className="car-image-placeholder">
                <img
                    src={`http://localhost:8000${car.image}`}
                    alt={car.model}
                    style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                />
                </div>
                <div className="car-details">
                <h4>{car.model}</h4>
                <p>Type: {car.type}</p>
                <p>Price: ₹{car.rent_per_day}/day</p>
                <p className="availability booked">Booked</p>
                </div>
            </div>
            ))}
        </div>
        </section>

      </div>
    </div>
  );
}

export default Dashboard;