import React from 'react';
import '../Style/PaymentCard.css';

function PaymentCard({ payment }) {
  return (
    <div className="payment-card">
      <h2>Payment ID: {payment.id}</h2>
      <p><strong>Customer:</strong> {payment.customerName}</p>
      <p><strong>Amount:</strong> ₹{payment.amount}</p>
      <p><strong>Payment Method:</strong> {payment.method}</p>
      <p><strong>Date:</strong> {payment.date}</p>
      <p><strong>Status:</strong>
        <span className={payment.status === "Completed" ? "status-completed" : "status-pending"}>
          {payment.status}
        </span>
      </p>
    </div>
  );
}

export default PaymentCard;
