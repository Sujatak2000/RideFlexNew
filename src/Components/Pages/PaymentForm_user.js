import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/Booking.css';

const BookingList = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const role = localStorage.getItem('role');
      const userId = localStorage.getItem('userid');

      if (role === 'admin') {
        const res = await axios.get('http://127.0.0.1:8000/rental-bookings/');
        setBookings(res.data);
      } else {
        const res = await axios.get(`http://127.0.0.1:8000/user-payments/${userId}`);
        setBookings(res.data);
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const handleConfirm = async (id) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/rental-bookings/${id}/`, {
        is_varify: true,
      });
      fetchBookings(); // Refresh after update
    } catch (error) {
      console.error('Error confirming booking:', error);
    }
  };

  const handlePayment = async (booking) => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/create-razorpay-order/', {
        amount: booking.total_amount,
        user_id: localStorage.getItem('userid'),
        booking_id: booking.id,
        car_id: booking.car, // assuming booking.car holds car ID
      });

      const options = {
        key: 'rzp_test_s79mdLqr3Mp1I3', // Or use: res.data.razorpay_key
        amount: res.data.amount,
        currency: "INR",
        name: "Car Rental",
        description: `Payment for Booking #${booking.id}`,
        order_id: res.data.order_id,
        handler: async function (response) {
          alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);

          try {
            await axios.post('http://127.0.0.1:8000/payment-success/', {
              payment_id: response.razorpay_payment_id,
              order_id: response.razorpay_order_id,
            });
            fetchBookings(); // refresh bookings after payment
          } catch (err) {
            console.error("Failed to record payment in backend:", err);
          }
        },
        prefill: {
          name: localStorage.getItem('username') || 'Customer',
          email: '',
          contact: ''
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Error in Razorpay Payment:', error);
    }
  };

  return (
    <div className="booking-details-container">
      <h2>All Rental Bookings</h2>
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
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.user_name || 'N/A'}</td>
              <td>{booking.car_name}</td>
              <td>{booking.start_date}</td>
              <td>{booking.no_of_days} Days</td>
              <td>{booking.pickup_time}</td>
              <td>₹{booking.total_amount}</td>
              <td>{booking.is_payment ? 'Paid' : 'Pending'}</td>
              <td>{booking.is_complete ? 'Completed' : 'In Progress'}</td>
              <td>{booking.is_varify ? 'Verified' : 'Unverified'}</td>
              <td>
                {localStorage.getItem('role') === 'admin' && !booking.is_varify && (
                  <button onClick={() => handleConfirm(booking.id)}>Confirm Booking</button>
                )}
                {localStorage.getItem('role') !== 'admin' && !booking.is_payment && (
                  <button onClick={() => handlePayment(booking)}>Pay Now</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingList;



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
//       const userId = localStorage.getItem('userid');

//       if (role === 'admin') {
//         const res = await axios.get('http://127.0.0.1:8000/rental-bookings/');
//         setBookings(res.data);
//       } else {
//         const res = await axios.get(`http://127.0.0.1:8000/api/payment/success/${userId}`);
//         setBookings([res.data]); // if single record; or modify backend to return list
//       }
//     } catch (err) {
//       console.error('Error fetching bookings:', err);
//     }
//   };

//   const handleConfirm = async (id) => {
//     try {
//       await axios.patch(`http://127.0.0.1:8000/rental-bookings/${id}/`, {
//         is_varify: true,
//       });
//       fetchBookings();
//     } catch (error) {
//       console.error('Error confirming booking:', error);
//     }
//   };

//   const handlePayment = async (booking) => {
//     try {
//       const res = await axios.post('http://127.0.0.1:8000/api/payment/', {
//         amount: booking.total_amount,
//         user_id: localStorage.getItem('userid'),
//         booking_id: booking.id,
//         car_id: booking.car,
//       });

//       const options = {
//         key: res.data.razorpay_key,
//         amount: res.data.amount,
//         currency: "INR",
//         name: "Car Rental",
//         description: `Payment for Booking #${booking.id}`,
//         order_id: res.data.order_id,
//         handler: async function (response) {
//           alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);

//           try {
//             await axios.post('http://127.0.0.1:8000/api/payment/success/', {
//               payment_id: response.razorpay_payment_id,
//               order_id: response.razorpay_order_id,
//             });
//             fetchBookings();
//           } catch (err) {
//             console.error("Failed to record payment in backend:", err);
//           }
//         },
//         prefill: {
//           name: localStorage.getItem('username') || 'Customer',
//           email: '',
//           contact: ''
//         },
//         theme: {
//           color: "#3399cc"
//         }
//       };

//       if (window.Razorpay) {
//         const rzp = new window.Razorpay(options);
//         rzp.open();
//       } else {
//         alert("Razorpay SDK not loaded.");
//       }
//     } catch (error) {
//       console.error('Error in Razorpay Payment:', error);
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
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.length === 0 ? (
//             <tr><td colSpan="11">No bookings found.</td></tr>
//           ) : (
//             bookings.map((booking) => (
//               <tr key={booking.id}>
//                 <td>{booking.id}</td>
//                 <td>{booking.user_name || 'N/A'}</td>
//                 <td>{booking.car_name}</td>
//                 <td>{booking.start_date}</td>
//                 <td>{booking.no_of_days} Days</td>
//                 <td>{booking.pickup_time}</td>
//                 <td>₹{booking.total_amount}</td>
//                 <td>{booking.is_payment ? 'Paid' : 'Pending'}</td>
//                 <td>{booking.is_complete ? 'Completed' : 'In Progress'}</td>
//                 <td>{booking.is_varify ? 'Verified' : 'Unverified'}</td>
//                 <td>
//                   {localStorage.getItem('role') === 'admin' && !booking.is_varify && (
//                     <button onClick={() => handleConfirm(booking.id)}>Confirm Booking</button>
//                   )}
//                   {localStorage.getItem('role') !== 'admin' && !booking.is_payment && (
//                     <button onClick={() => handlePayment(booking)}>Pay Now</button>
//                   )}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BookingList;
