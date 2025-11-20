// import React from 'react';
// import { Card } from 'antd';
// import '../Style/ProfileUser_staff.css';

// function UserProfileList() {
//   const users = [
//     {
//       id: 1,
//       name: 'Rahul Sharma',
//       email: 'rahul@example.com',
//       phone: '9876543210',
//       role: 'User',
//       avatar: 'https://via.placeholder.com/100',
//       joiningDate: '2023-03-10',
//       lastLogin: '2025-07-10 10:30',
//       address: '456, User Colony, Pune',
//     },
//     {
//       id: 2,
//       name: 'Priya Singh',
//       email: 'priya@example.com',
//       phone: '9123456789',
//       role: 'User',
//       avatar: 'https://via.placeholder.com/100',
//       joiningDate: '2022-05-20',
//       lastLogin: '2025-07-09 11:15',
//       address: '789, River Park, Delhi',
//     },
//     {
//       id: 3,
//       name: 'Amit Patel',
//       email: 'amit@example.com',
//       phone: '9988776655',
//       role: 'User',
//       avatar: 'https://via.placeholder.com/100',
//       joiningDate: '2021-09-12',
//       lastLogin: '2025-07-08 09:45',
//       address: '321, Lake View, Mumbai',
//     },
//   ];

//   return (
//     <div className="user-profile-wrapper">
//       {users.map((user) => (
//         <Card key={user.id} className="user-profile-card" title={`User Profile - ${user.name}`}>
//           <div className="user-avatar">
//             <img src={user.avatar} alt="Avatar" />
//           </div>
//           <h2>{user.name}</h2>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Phone:</strong> {user.phone}</p>
//           <p><strong>Role:</strong> {user.role}</p>
//           <p><strong>Joining Date:</strong> {user.joiningDate}</p>
//           <p><strong>Last Login:</strong> {user.lastLogin}</p>
//           <p><strong>Address:</strong> {user.address}</p>
//         </Card>
//       ))}
//     </div>
//   );
// }

// export default UserProfileList;





// import React, { useState, useEffect } from 'react';
// import { Card, message } from 'antd';
// import axios from 'axios';
// import '../Style/ProfileUser_staff.css';

// function ProfileUser_staff() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await axios.get('http://127.0.0.1:8000/register/');
//         const filteredUsers = res.data.filter(user => user.role.toLowerCase() === 'user');
//         setUsers(filteredUsers);
//       } catch (err) {
//         console.error('Error fetching users:', err);
//         message.error('Failed to fetch user profiles');
//       }
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div className="user-profile-wrapper">
//       {users.map((user) => (
//         <Card key={user.id} className="user-profile-card" title={`User Profile - ${user.name}`}>
//           <div className="user-avatar">
//             <img src={user.avatar || "https://via.placeholder.com/100"} alt="Avatar" />
//           </div>
//           <h2>{user.name}</h2>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Phone:</strong> {user.phone}</p>
//           <p><strong>Role:</strong> {user.role}</p>
//           <p><strong>Joining Date:</strong> {user.joiningDate || "N/A"}</p>
//           <p><strong>Last Login:</strong> {user.lastLogin || "N/A"}</p>
//           <p><strong>Address:</strong> {user.address}</p>
//         </Card>
//       ))}
//     </div>
//   );
// }

// export default ProfileUser_staff;



import React, { useState, useEffect } from 'react';
import { Card, message } from 'antd';
import axios from 'axios';
import '../Style/ProfileUser_staff.css';

function ProfileUser_staff() {
  const [users, setUsers] = useState([]);


useEffect(() => {
  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/register/');
      console.log("API Data:", res.data);  // 🔍 Add this line
      const filteredUsers = res.data.filter(user => user.role.toLowerCase() === 'customer');
      setUsers(filteredUsers);
    } catch (err) {
      console.error('Error fetching users:', err);
      message.error('Failed to fetch user profiles');
    }
  };

  fetchUsers();
}, []);


  return (
    <div className="user-profile-wrapper">
      {users.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No user profiles available</p>
      ) : (
        users.map((user) => (
          <Card
            key={user.id}
            className="user-profile-card"
            title={`User Profile - ${user.username|| user.name || "Unknown"}`}
          >
            <div className="user-avatar">
              {/* <img
                src={user.avatar || "https://via.placeholder.com/100"}
                alt="Avatar"
              /> */}
            </div>
            <h2>{user.firstname || user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.contact}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Address:</strong> {user.address || "Not Provided"}</p>
          </Card>
        ))
      )}
    </div>
  );
}

export default ProfileUser_staff;

