// import React, { useState } from 'react';
// import { FaUserAlt } from "react-icons/fa";
// import { RiLockPasswordFill } from "react-icons/ri";
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Log.css';

// function Login() {
//   const navigate = useNavigate();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleLogin = async (e) => {
//     e.preventDefault();  // form reload roko
//     try {
//       const response = await axios.post('http://127.0.0.1:8000/login/', {
//         username,
//         password,

//       });
//       console.log(response.data);

//       const role = response.data.role;
//       const userid = response.data.user_id;
//       localStorage.setItem("isLoggedIn", "true");
//       localStorage.setItem("role", role);
//       localStorage.setItem("username", username);
//       localStorage.setItem("userid", userid);
//       alert("Login Successfully")

//       // if (role === "admin") {
//       //   navigate("/adminDashboard");
//       // } else {
//       //   navigate("/userDashboard");
//       // }

//       if (role === "admin") {
//         navigate("/adminDashboard");
//       } else if (role === "staff") {
//         navigate("/staffDashboard");
//       } else {
//         navigate("/userDashboard");
//       }

//     } catch (error) {
//       console.error(error);
//       alert("Invalid Username or Password");
//     }
//   };

//   return (
//     <div className='Log_super_main_div'>
//       <form onSubmit={handleLogin}>
//         <div className='Log_main_div'>
//           <center><h1 className='Log_h'> Login</h1></center>
//           <div className='Log_div1'>
//             <FaUserAlt className='Log_logo' />
//             <input
//               type='text'
//               placeholder='Username'
//               className='Log_input'
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>

//           <div className='Log_div2'>
//             <RiLockPasswordFill className='Log_logo' />
//             <input
//               type='password'
//               placeholder='Password'
//               className='Log_input'
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <div>
//             <button className='Log_button' type='submit'>Login</button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Login;







import React, { useState } from 'react';
import { FaUserAlt } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Log.css';

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8000/login/', {
        username,
        password,
      });

      const role = response.data.role;
      const userid = response.data.user_id;
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", role);
      localStorage.setItem("username", username);
      localStorage.setItem("userid", userid);
      alert("Login Successfully");

      if (role === "admin") {
        navigate("/adminDashboard");
      } else if (role === "staff") {
        navigate("/staffDashboard");
      } else {
        navigate("/userDashboard");
      }
    } catch (error) {
      console.error(error);
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className='Log_super_main_div'>
      <form onSubmit={handleLogin}>
        <div className='Log_main_div'>
          <center><h1 className='Log_h'> Login</h1></center>
          <div className='Log_div1'>
            <FaUserAlt className='Log_logo' />
            <input
              type='text'
              placeholder='Username'
              className='Log_input'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className='Log_div2'>
            <RiLockPasswordFill className='Log_logo' />
            <input
              type='password'
              placeholder='Password'
              className='Log_input'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* 🔵 Forgot Password Link */}
          <div style={{ textAlign: "right", margin: "5px 0" }}>
            <Link to="/forgot-password" style={{ color:"#ff9100" , textDecoration: "none", fontSize: "14px" }}>
              Forgot Password?
            </Link>
          </div>

          <div>
            <button className='Log_button' type='submit'>Login</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;

