import React, { useState } from 'react';
import '../Style/Payment_staff.css';

const PaymentDetails = () => {
  const [payments] = useState([
    {
      id: 501,
      customerName: 'Sujata Kankde',
      amount: 3600,
      paymentDate: '2025-07-01',
      mode: 'UPI',
      status: 'Success'
    },
    {
      id: 502,
      customerName: 'Rahul Sharma',
      amount: 12500,
      paymentDate: '2025-07-05',
      mode: 'Card',
      status: 'Pending'
    },
    {
      id: 503,
      customerName: 'Priya Singh',
      amount: 2200,
      paymentDate: '2025-07-03',
      mode: 'Cash',
      status: 'Success'
    }
  ]);

  return (
    <div className="payment-details-container">
      <h2>Payment Details</h2>
      <table className="payment-table">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Customer Name</th>
            <th>Amount (₹)</th>
            <th>Payment Date</th>
            <th>Payment Mode</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id}>
              <td>{payment.id}</td>
              <td>{payment.customerName}</td>
              <td>{payment.amount}</td>
              <td>{payment.paymentDate}</td>
              <td>{payment.mode}</td>
              <td>{payment.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentDetails;
