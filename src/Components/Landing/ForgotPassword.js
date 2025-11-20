import axios from 'axios';
import { useState } from 'react';
function ForgotPassword() {
  const [email, setEmail] = useState("");

  const sendResetEmail = async () => {
    await axios.post("http://localhost:8000/request-reset-email/", { email });
    alert("Check your email for reset link.");
  };

  return (
    <div>
      <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
      <button onClick={sendResetEmail}>Send Reset Email</button>
    </div>
  );
}
export default ForgotPassword