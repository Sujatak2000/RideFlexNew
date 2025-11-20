// import React from 'react';
// import { Card, Button } from 'antd';
// import '../Style/PaymentTable_user.css';

// function PaymentReceipt_user() {
//   const receipt = {
//     receiptNumber: 'RECPT-20250710-001',
//     userName: 'Rahul Sharma',
//     email: 'rahul@example.com',
//     phone: '9876543210',
//     carName: 'Toyota Fortuner',
//     carNumber: 'MH12AB1234',
//     rentPerDay: 3500,
//     totalDays: 4,
//     totalAmount: 14000,
//     paymentDate: '2025-07-10',
//     paymentMode: 'UPI',
//     transactionId: 'TXN20250710123456'
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   return (
//     <div className="receipt-wrapper">
//       <Card className="receipt-card" title="Payment Receipt">
//         <div className="receipt-details">
//           <p><strong>Receipt No:</strong> {receipt.receiptNumber}</p>
//           <p><strong>Name:</strong> {receipt.userName}</p>
//           <p><strong>Email:</strong> {receipt.email}</p>
//           <p><strong>Phone:</strong> {receipt.phone}</p>
//           <p><strong>Car Name:</strong> {receipt.carName}</p>
//           <p><strong>Car Number:</strong> {receipt.carNumber}</p>
//           <p><strong>Rent Per Day:</strong> ₹{receipt.rentPerDay}</p>
//           <p><strong>Total Days:</strong> {receipt.totalDays}</p>
//           <p><strong>Total Amount:</strong> ₹{receipt.totalAmount}</p>
//           <p><strong>Payment Date:</strong> {receipt.paymentDate}</p>
//           <p><strong>Payment Mode:</strong> {receipt.paymentMode}</p>
//           <p><strong>Transaction ID:</strong> {receipt.transactionId}</p>
//         </div>
//         <div className="print-button">
//           <Button type="primary" onClick={handlePrint}>
//             Print Receipt
//           </Button>
//         </div>
//       </Card>
//     </div>
//   );
// }

// export default PaymentReceipt_user;




import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, message } from 'antd';

function PaymentTable_user() {
  const [payment, setPayment] = useState(null);
  const userId = localStorage.getItem('userid');

  useEffect(() => {
    const fetchLatestPayment = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/payment-success/${userId}`);
        setPayment(res.data);
        console.log(res);
      } catch (err) {
        console.error('Error fetching payment:', err);
        message.error('Failed to load payment receipt');
      }
    };

     fetchLatestPayment();
  }, [userId]);

  if (!payment) {
    return <p style={{ padding: '30px' }}>Loading payment receipt...</p>;
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
      <Card
        title="Payment Receipt"
        variant={true}
        style={{ width: 500, textAlign: 'left', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
      >
        {[
          { label: 'Payment ID', value: payment.payment_id },
          { label: 'Order ID', value: payment.order_id },
          { label: 'Booking ID', value: payment.Booking_id },
          { label: 'User Name', value: payment.user_name },
          { label: 'Car Name', value: payment.car_name },
          { label: 'Amount Paid', value: `₹${payment.amount}` },
          { label: 'Date', value: new Date(payment.created_at).toLocaleString() },
        ].map((item, index) => (
          <p key={index}>
            <strong>{item.label}:</strong> {item.value}
          </p>
        ))}

        <p style={{ marginTop: '20px', fontWeight: 'bold', color: 'green' }}>
          ✅ Payment Successful
        </p>
      </Card>
</div>

  );
}

export default PaymentTable_user;

