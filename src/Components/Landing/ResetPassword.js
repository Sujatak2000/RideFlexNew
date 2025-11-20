// // import { useParams } from "react-router-dom";
// // import axios from "axios";

// // function ResetPassword() {
// //   const { uidb64, token } = useParams();
// //   const [password, setPassword] = useState("");

// //   const resetPassword = async () => {
// //     await axios.post(http://localhost:8000/password-reset/${uidb64}/${token}/, 
// //         {
// //       password
// //     });
// //     alert("Password reset successful!");
// //   };

// //   return (
// //     <div>
// //       <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="New Password" />
// //       <button onClick={resetPassword}>Reset Password</button>
// //     </div>
// //   );
// // }






// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { useState } from "react"; // ✅ import useState

// function ResetPassword() {
//   const { uidb64, token } = useParams();
//   const [password, setPassword] = useState("");

//   const resetPassword = async () => {
//     try {
//       await axios.post(`http://localhost:8000/password-reset/${uidb64}/${token}/`, {
//         password,
//       });
//       alert("Password reset successful!");
//     } catch (error) {
//       console.error("Error resetting password:", error);
//       alert("Password reset failed.");
//     }
//   };

//   return (
//     <div style={{ margin: "40px" }}>
//       <h2>Reset Your Password</h2>
//       <input
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="New Password"
//         style={{ padding: "8px", width: "300px", marginBottom: "10px" }}
//       />
//       <br />
//       <button onClick={resetPassword} style={{ padding: "8px 20px" }}>
//         Reset Password
//       </button>
//     </div>
//   );
// }

// export default ResetPassword;
import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const { uidb64, token } = useParams();
  const [password, setPassword] = useState("");

  const resetPassword = async () => {
    await axios.post(`http://localhost:8000/password-reset/${uidb64}/${token}/`, {
      password
    });
    alert("Password reset successful!");
  };

  return (
    <div>
      <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="New Password" />
      <button onClick={resetPassword}>Reset Password</button>
    </div>
  );
}
export default ResetPassword