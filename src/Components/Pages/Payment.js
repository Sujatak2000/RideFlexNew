import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Style/Payment.css';

const Payment = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/payment-success/')
      .then(response => {
        setPayments(response.data);
      })
      .catch(error => {
        console.error("Error fetching payments:", error);
      });
  }, []);

  return (
    <div className="payment-details-container">
      <h2>Payment Details</h2>
      <table className="payment-table">
        <thead>
          <tr>
            <th>Payment ID</th>
                  <th>Order ID</th>
            <th>Customer Name</th>
               <th>Car No</th>
            <th>Amount (₹)</th>
            <th>Payment Date</th>
            <th>Status</th>
            <th>Booking Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.length > 0 ? (
            payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.payment_id || `#${payment.id}`}</td>
                <td>{payment.order_id}</td>
                   <td>{payment.user_name}</td>
                   <td>{payment.car_name}</td>
                <td>{payment.amount}</td>
                <td>{payment.date}</td>
                <td>{payment.payment_status ? "Success" : "Pending"}</td>
                <td>{payment.booking_status}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Payments Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Payment;
