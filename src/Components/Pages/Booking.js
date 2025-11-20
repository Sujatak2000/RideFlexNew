// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/Booking.css';

// const BookingList = () => {
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const res = await axios.get('http://127.0.0.1:8000/rental-bookings/');
//         setBookings(res.data);
//       } catch (err) {
//         console.error('Error fetching bookings:', err);
//       }
//     };

//     fetchBookings();
//   }, []);

//   return (
//     <div className="booking-details-container">
//       <h2>All Rental Bookings</h2>
//       <table className="booking-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Customer</th>
//             <th>Car</th>
//             <th>Start Date</th>
//             <th>No. of Days</th>
//             <th>Pickup Time</th>
//             <th>Total Amount</th>
//             <th>Payment Status</th>
//             <th>Booking Status</th>
//             <th>Verification</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking.id}>
//               <td>{booking.id}</td>
//               <td>{booking.user_name || 'N/A'}</td>
//               <td>{booking.car_name}</td>
//               <td>{booking.start_date}</td>
//               <td>{booking.no_of_days} Days</td>
//               <td>{booking.pickup_time}</td>
//               <td>₹{booking.total_amount}</td>
//               <td>{booking.is_payment ? 'Paid' : 'Pending'}</td>
//               <td>{booking.is_complete ? 'Completed' : 'In Progress'}</td>
//               <td>{booking.is_varify ? 'Verified' : 'Unverified'}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BookingList;



// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/Booking.css';

// const BookingList = () => {
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const role = localStorage.getItem('role');
//       if (role === 'admin' || role === 'staff'){
//       const res = await axios.get('http://127.0.0.1:8000/rental-bookings/');
//       setBookings(res.data);
//       }else{
//          const res = await axios.get(`http://127.0.0.1:8000/user-booking/${localStorage.getItem('userid')}`);
//          setBookings(res.data);
//       }
      
//     } catch (err) {
//       console.error('Error fetching bookings:', err);
//     }
//   };

//   const handleConfirm = async (id) => {
//     try {
//       await axios.get(`http://127.0.0.1:8000/rental-bookings/${id}/`, {
//         is_varify: true,
//       });
//       // Refresh data
//       fetchBookings();
//     } catch (error) {
//       console.error('Error confirming booking:', error);
//     }
//   };

//   return (
//     <div className="booking-details-container">
//       <h2>All Rental Bookings</h2>
//       <table className="booking-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Customer</th>
//             <th>Car</th>
//             <th>Start Date</th>
//             <th>No. of Days</th>
//             <th>Pickup Time</th>
//             <th>Total Amount</th>
//             <th>Payment Status</th>
//             <th>Booking Status</th>
//             <th>Verification</th>

//             {localStorage.getItem('role') ==='admin' &&
//             <th>Action</th>
//              }
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((booking) => (
//             <tr key={booking.id}>
//               <td>{booking.id}</td>
//               <td>{booking.user_name || 'N/A'}</td>
//               <td>{booking.car_name}</td>
//               <td>{booking.start_date}</td>
//               <td>{booking.no_of_days} Days</td>
//               <td>{booking.pickup_time}</td>
//               <td>₹{booking.total_amount}</td>
//               <td>{booking.is_payment ? 'Success' : 'Pending'}</td>
//               <td>{booking.is_complete ? 'Completed' : 'In Progress'}</td>
//               <td>{booking.is_varify ? 'Verified' : 'Unverified'}</td>
//                 {localStorage.getItem('role') ==='admin' &&
//               <td>
//                 {!booking.is_varify && (
//                   <button onClick={() => handleConfirm(booking.id)}>
//                     Confirm Booking
//                   </button>
//                 )}
//               </td>
// }
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BookingList;





// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// function BookingTable() {
//   const [bookings, setBookings] = useState([]);
//   const [searchCustomer, setSearchCustomer] = useState('');
//   const [searchPayment, setSearchPayment] = useState('');
//   const [searchCarNo, setSearchCarNo] = useState('');

//   useEffect(() => {
//     axios.get('http://127.0.0.1:8000/all-bookings/')
//       .then(res => setBookings(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const filteredBookings = bookings.filter((booking) =>
//     booking.customer.toLowerCase().includes(searchCustomer.toLowerCase()) &&
//     booking.payment_status.toLowerCase().includes(searchPayment.toLowerCase()) &&
//     booking.car.toString().includes(searchCarNo)
//   );

//   return (
//     <div>
//       <h2>All Rental Bookings</h2>

//       {/* Search Filters */}
//       <div style={{ marginBottom: '10px' }}>
//         <input
//           type="text"
//           placeholder="Search by Customer Name"
//           value={searchCustomer}
//           onChange={(e) => setSearchCustomer(e.target.value)}
//           style={{ marginRight: '10px' }}
//         />
//         <input
//           type="text"
//           placeholder="Search by Payment Status"
//           value={searchPayment}
//           onChange={(e) => setSearchPayment(e.target.value)}
//           style={{ marginRight: '10px' }}
//         />
//         <input
//           type="text"
//           placeholder="Search by Car No."
//           value={searchCarNo}
//           onChange={(e) => setSearchCarNo(e.target.value)}
//         />
//       </div>

//       {/* Booking Table */}
//       <table border="1">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Customer</th>
//             <th>Car</th>
//             <th>Start Date</th>
//             <th>No. of Days</th>
//             <th>Pickup Time</th>
//             <th>Total Amount</th>
//             <th>Payment Status</th>
//             <th>Booking Status</th>
//             <th>Verification</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredBookings.map((booking, index) => (
//             <tr key={index}>
//               <td>{booking.id}</td>
//               <td>{booking.customer}</td>
//               <td>{booking.car}</td>
//               <td>{booking.start_date}</td>
//               <td>{booking.no_of_days}</td>
//               <td>{booking.pickup_time}</td>
//               <td>₹{booking.total_amount.toFixed(2)}</td>
//               <td>{booking.payment_status}</td>
//               <td>{booking.booking_status}</td>
//               <td>{booking.verification}</td>
//               <td>
//                 {booking.verification === "Unverified" && (
//                   <button>Confirm Booking</button>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default BookingTable;






import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/Booking.css';

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [searchCustomer, setSearchCustomer] = useState('');
  const [searchPayment, setSearchPayment] = useState('');
  const [searchCar, setSearchCar] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const role = localStorage.getItem('role');
      let res;
      if (role === 'admin' || role === 'staff') {
        res = await axios.get('http://127.0.0.1:8000/rental-bookings/');
      } else {
        res = await axios.get(`http://127.0.0.1:8000/user-booking/${localStorage.getItem('userid')}`);
      }
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const handleConfirm = async (id) => {
    try {
      await axios.get(`http://127.0.0.1:8000/rental-bookings/${id}/`, {
        is_varify: true,
      });
      fetchBookings(); // Refresh list
    } catch (error) {
      console.error('Error confirming booking:', error);
    }
  };

  // Filter bookings based on search input
  const filteredBookings = bookings.filter((booking) =>
    (booking.user_name || '').toLowerCase().includes(searchCustomer.toLowerCase()) &&
    (booking.is_payment ? 'Success' : 'Pending').toLowerCase().includes(searchPayment.toLowerCase()) &&
    (booking.car_name || '').toString().includes(searchCar)
  );

  return (
    <div className="booking-details-container">
      <h2>All Rental Bookings</h2><br></br>

      {/* Search Filters */}
      <div className="search-filters" style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Search by Customer Name"
          value={searchCustomer}
          onChange={(e) => setSearchCustomer(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Search by Payment Status"
          value={searchPayment}
          onChange={(e) => setSearchPayment(e.target.value)}
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Search by Car No."
          value={searchCar}
          onChange={(e) => setSearchCar(e.target.value)}
        />
      </div>

      {/* Booking Table */}
      <table className="booking-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Car</th>
            <th>Start Date</th>
            <th>No. of Days</th>
            <th>Pickup Time</th>
            <th>Total Amount</th>
            <th>Payment Status</th>
            <th>Booking Status</th>
            <th>Verification</th>
            {localStorage.getItem('role') === 'admin' && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {filteredBookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.user_name || 'N/A'}</td>
              <td>{booking.car_name}</td>
              <td>{booking.start_date}</td>
              <td>{booking.no_of_days} Days</td>
              <td>{booking.pickup_time}</td>
              <td>₹{booking.total_amount}</td>
              <td>{booking.is_payment ? 'Success' : 'Pending'}</td>
              <td>{booking.is_complete ? 'Completed' : 'In Progress'}</td>
              <td>{booking.is_varify ? 'Verified' : 'Unverified'}</td>
              {localStorage.getItem('role') === 'admin' && (
                <td>
                  {!booking.is_varify && (
                    <button onClick={() => handleConfirm(booking.id)}>
                      Confirm Booking
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingList;
