import React from 'react';

function Payment() {
  const loadRazorpay = () => {
    const options = {
      key: 'YOUR_RAZORPAY_KEY', // 🔑 Replace with your Razorpay key
      amount: 50000, // Amount in paise (50000 paise = ₹500)
      currency: 'INR',
      name: 'Rental Car',
      description: 'Car Booking Payment',
      image: 'https://yourlogo.png', // Optional: Your logo link
      handler: function (response) {
        alert('Payment successful!');
        alert('Payment ID: ' + response.razorpay_payment_id);
        console.log(response);
      },
      prefill: {
        name: 'Customer Name',
        email: 'customer@example.com',
        contact: '9999999999',
      },
      notes: {
        address: 'Rental Car Office',
      },
      theme: {
        color: '#3399cc',
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Complete Your Payment</h2>
      <button
        onClick={loadRazorpay}
        style={{
          backgroundColor: '#007bff',
          color: '#fff',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Pay ₹500
      </button>
    </div>
  );
}

export default Payment;
