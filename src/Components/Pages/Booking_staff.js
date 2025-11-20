import React, { useState } from 'react';
import '../Style/Booking_staff.css';

const BookingDetails = () => {
  const [bookings] = useState([
    {
      id: 101,
      customerName: 'Sujata Kankde',
      carName: 'Hyundai i20',
      bookingDate: '2025-07-01',
      duration: '3 Days',
      paymentStatus: 'Paid'
    },
    {
      id: 102,
      customerName: 'Rahul Sharma',
      carName: 'Toyota Innova',
      bookingDate: '2025-07-05',
      duration: '5 Days',
      paymentStatus: 'Pending'
    },
    {
      id: 103,
      customerName: 'Priya Singh',
      carName: 'Maruti Swift',
      bookingDate: '2025-07-03',
      duration: '2 Days',
      paymentStatus: 'Paid'
    }
  ]);

  return (
    <div className="booking-details-container">
      <h2>All Booking Details</h2>
      <table className="booking-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer Name</th>
            <th>Car Name</th>
            <th>Booking Date</th>
            <th>Duration</th>
            <th>Payment Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.customerName}</td>
              <td>{booking.carName}</td>
              <td>{booking.bookingDate}</td>
              <td>{booking.duration}</td>
              <td>{booking.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingDetails;
