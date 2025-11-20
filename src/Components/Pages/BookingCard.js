import React from 'react';
import '../Style/BookingCard.css';

function BookingCard({ booking }) {
  return (
    <div className="booking-card">
      <h2>Booking ID: {booking.id}</h2>
      <p><strong>Customer:</strong> {booking.customerName}</p>
      <p><strong>Email:</strong> {booking.email}</p>
      <p><strong>Phone:</strong> {booking.phone}</p>
      <p><strong>Car:</strong> {booking.carName}</p>
      <p><strong>Pickup Location:</strong> {booking.pickupLocation}</p>
      <p><strong>Drop Location:</strong> {booking.dropLocation}</p>
      <p><strong>Pickup Date:</strong> {booking.pickupDate}</p>
      <p><strong>Status:</strong> 
        <span className={booking.status === "Confirmed" ? "status-confirmed" : "status-pending"}>
          {booking.status}
        </span>
      </p>
    </div>
  );
}

export default BookingCard;
