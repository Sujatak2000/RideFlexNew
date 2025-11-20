// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/Booking_userDashboard.css';

// const BASE_URL = 'http://127.0.0.1:8000';

// const Booking_userDashboard = () => {
//   const [cars, setCars] = useState([]);
//   const [selectedCar, setSelectedCar] = useState(null);
//   const [days, setDays] = useState('');
//   const [startDate, setStartDate] = useState('');
//   const [pickupTime, setPickupTime] = useState('');
//   const [totalAmount, setTotalAmount] = useState(0);
//   const [endDate, setEndDate] = useState('');

//   const userId = localStorage.getItem('userid');

//   useEffect(() => {
//     const fetchCars = async () => {
//       try {
//         const res = await axios.get(`${BASE_URL}/available-cars/`);
//         setCars(res.data);
//       } catch (err) {
//         console.error('Error fetching cars:', err);
//       }
//     };

//     fetchCars();
//   }, []);

//   const handleBookingClick = (car) => {
//     setSelectedCar(car);
//     setDays('');
//     setStartDate('');
//     setPickupTime('');
//     setTotalAmount(0);
//     setEndDate('');
//   };

//   const handleDaysChange = (value) => {
//     setDays(value);
//     if (value && startDate) {
//       calculateTotal(value, startDate);
//     }
//   };

//   const handleStartDateChange = (value) => {
//     setStartDate(value);
//     if (days && value) {
//       calculateTotal(days, value);
//     }
//   };

//   const calculateTotal = (daysValue, startDateValue) => {
//     const total = selectedCar.rent_per_day * Number(daysValue);
//     setTotalAmount(total);

//     const start = new Date(startDateValue);
//     start.setDate(start.getDate() + Number(daysValue));
//     setEndDate(start.toISOString().split('T')[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const bookingData = {
//       car: selectedCar.id,
//       user: userId,
//       no_of_days: days,
//       total_amount: totalAmount,
//       start_date: startDate,
//       end_date: endDate,
//       pickup_time: pickupTime,
//     };

//     try {
//       await axios.post(`${BASE_URL}/rental-bookings/`, bookingData);
//       alert('Booking Successful!');
//       setSelectedCar(null);
//     } catch (err) {
//       console.error('Booking Failed:', err);
//       alert('Booking Failed!');
//     }
//   };

//   return (
//     <div className="booking-section-container">
//       <h2>Available Cars for Booking</h2>
//       <div className="car-list">
//         {cars.map((car) => (
//           <div className="car-card" key={car.id}>
//             <div className="car-image">
//               <img
//                 src={car.image ? `${BASE_URL}${car.image}` : 'https://via.placeholder.com/300x180?text=No+Image'}
//                 alt={car.name}
//               />
//             </div>
//             <div className="car-info">
//               <h3>{car.brand} {car.model}</h3>
//               <p><strong>Seating Capacity:</strong> {car.seating_capacity}</p>
//               <p><strong>Rent per Day:</strong> ₹{car.rent_per_day}</p>
//               <button className="book-btn" onClick={() => handleBookingClick(car)}>
//                 Book Now
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {selectedCar && (
//         <div className="booking-modal">
//           <div className="modal-content">
//             <h3>Booking for {selectedCar.brand} {selectedCar.model}</h3>
//             <form onSubmit={handleSubmit}>
//               <label>
//                 No. of Days:
//                 <input
//                   type="number"
//                   value={days}
//                   onChange={(e) => handleDaysChange(e.target.value)}
//                   required
//                   min="1"
//                 />
//               </label>
//               <label>
//                 Start Date:
//                 <input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => handleStartDateChange(e.target.value)}
//                   required
//                 />
//               </label>
//               <label>
//                 Pickup Time:
//                 <input
//                   type="time"
//                   value={pickupTime}
//                   onChange={(e) => setPickupTime(e.target.value)}
//                   required
//                 />
//               </label>
//               <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
//               {endDate && <p><strong>End Date:</strong> {endDate}</p>}
//               <button type="submit">Submit Booking</button>
//               <button type="button" onClick={() => setSelectedCar(null)}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Booking_userDashboard;









// import React, { useState } from 'react';
// import '../Style/Booking_userDashboard.css';

// const Booking_userDashboard = ({ user, cars = [] }) => {
//   const [searchModel, setSearchModel] = useState('');
//   const [searchSeats, setSearchSeats] = useState('');

//   if (!user) {
//     return <div className="profile-container"><p>Loading user profile...</p></div>;
//   }

//   const filteredCars = cars.filter(car => {
//     const matchModel = car.model.toLowerCase().includes(searchModel.toLowerCase());
//     const matchSeats = searchSeats === '' || car.seating_capacity.toString() === searchSeats;
//     return matchModel && matchSeats;
//   });

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <div className="profile-header">
//           <img
//             src={user?.profile_picture || 'https://via.placeholder.com/100'}
//             alt="Profile"
//             className="profile-img"
//           />
//           <h2>{user?.name || 'N/A'}</h2>
//           <p className="user-role">{user?.role || 'N/A'}</p>
//         </div>

//         <div className="profile-details">
//           <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
//           <p><strong>Phone:</strong> {user?.phone || 'N/A'}</p>
//           <p><strong>Address:</strong> {user?.address || 'N/A'}</p>
//           <p><strong>City:</strong> {user?.city || 'N/A'}</p>
//           <p><strong>Gender:</strong> {user?.gender || 'N/A'}</p>
//           <p><strong>Joined On:</strong> {user?.joined_date || 'N/A'}</p>
//         </div>

//         <div className="profile-actions">
//           <button className="edit-btn">Edit Profile</button>
//         </div>
//       </div>

//       {/* 🔍 Car Search Filter */}
//       <div className="search-section">
//         <h3>Search Cars</h3>
//         <input
//           type="text"
//           placeholder="Search by Model"
//           value={searchModel}
//           onChange={(e) => setSearchModel(e.target.value)}
//         />
//         <input
//           type="number"
//           placeholder="Seating Capacity"
//           value={searchSeats}
//           onChange={(e) => setSearchSeats(e.target.value)}
//         />
//       </div>

//       {/* 🚘 Filtered Car List */}
//       <div className="car-list">
//         {filteredCars.length > 0 ? (
//           filteredCars.map((car, index) => (
//             <div key={index} className="car-card">
//               <h4>{car.model}</h4>
//               <p><strong>Seats:</strong> {car.seating_capacity}</p>
//               <p><strong>Type:</strong> {car.type}</p>
//             </div>
//           ))
//         ) : (
//           <p>No matching cars found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Booking_userDashboard;







import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/Booking_userDashboard.css';

const BASE_URL = 'http://127.0.0.1:8000';

const Booking_userDashboard = () => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [days, setDays] = useState('');
  const [startDate, setStartDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [totalAmount, setTotalAmount] = useState(0);
  const [endDate, setEndDate] = useState('');

  // 🔍 Search filters
  const [searchName, setSearchName] = useState('');
  const [searchSeats, setSearchSeats] = useState('');

  const userId = localStorage.getItem('userid');

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/available-cars/`);
        setCars(res.data);
      } catch (err) {
        console.error('Error fetching cars:', err);
      }
    };
    fetchCars();
  }, []);

  const handleBookingClick = (car) => {
    setSelectedCar(car);
    setDays('');
    setStartDate('');
    setPickupTime('');
    setTotalAmount(0);
    setEndDate('');
  };

  const handleDaysChange = (value) => {
    setDays(value);
    if (value && startDate) {
      calculateTotal(value, startDate);
    }
  };

  const handleStartDateChange = (value) => {
    setStartDate(value);
    if (days && value) {
      calculateTotal(days, value);
    }
  };

  const calculateTotal = (daysValue, startDateValue) => {
    const total = selectedCar.rent_per_day * Number(daysValue);
    setTotalAmount(total);

    const start = new Date(startDateValue);
    start.setDate(start.getDate() + Number(daysValue));
    setEndDate(start.toISOString().split('T')[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bookingData = {
      car: selectedCar.id,
      user: userId,
      no_of_days: days,
      total_amount: totalAmount,
      start_date: startDate,
      end_date: endDate,
      pickup_time: pickupTime,
    };

    try {
      await axios.post(`${BASE_URL}/rental-bookings/`, bookingData);
      alert('Booking Successful!');
      setSelectedCar(null);
    } catch (err) {
      console.error('Booking Failed:', err);
      alert('Booking Failed!');
    }
  };

  // 🔍 Filter Cars
  const filteredCars = cars.filter((car) => {
    const nameMatch = `${car.brand} ${car.model}`.toLowerCase().includes(searchName.toLowerCase());
    const seatMatch = searchSeats ? car.seating_capacity.toString() === searchSeats : true;
    return nameMatch && seatMatch;
  });

  return (
    <div className="booking-section-container">
      <h2>Available Cars for Booking</h2><br></br>

      {/* 🔍 Search Filters */}
      <div className="search-filters">
        <input
          type="text"
          placeholder="Search by Car Name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Seating Capacity"
          value={searchSeats}
          onChange={(e) => setSearchSeats(e.target.value)}
        />
      </div>

      <div className="car-list">
        {filteredCars.map((car) => (
          <div className="car-card" key={car.id}>
            <div className="car-image">
              <img
                src={car.image ? `${BASE_URL}${car.image}` : 'https://via.placeholder.com/300x180?text=No+Image'}
                alt={car.name}
              />
            </div>
            <div className="car-info">
              <h3>{car.brand} {car.model}</h3>
              <p><strong>Seating Capacity:</strong> {car.seating_capacity}</p>
              <p><strong>Rent per Day:</strong> ₹{car.rent_per_day}</p>
              <button className="book-btn" onClick={() => handleBookingClick(car)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedCar && (
        <div className="booking-modal">
          <div className="modal-content">
            <h3>Booking for {selectedCar.brand} {selectedCar.model}</h3>
            <form onSubmit={handleSubmit}>
              <label>
                No. of Days:
                <input
                  type="number"
                  value={days}
                  onChange={(e) => handleDaysChange(e.target.value)}
                  required
                  min="1"
                />
              </label>
              <label>
                Start Date:
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  required
                />
              </label>
              <label>
                Pickup Time:
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  required
                />
              </label>
              <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
              {endDate && <p><strong>End Date:</strong> {endDate}</p>}
              <button type="submit">Submit Booking</button>
              <button type="button" onClick={() => setSelectedCar(null)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking_userDashboard;


