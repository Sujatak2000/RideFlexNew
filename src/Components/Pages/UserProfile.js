// import React, { useState } from 'react';
// import { Card, Button, Modal, Form, Input } from 'antd';

// function UserProfile() {
//   const [user, setUser] = useState({
//     name: 'Rahul Sharma',
//     email: 'rahul@example.com',
//     phone: '9876543210',
//     role: 'User',
//     address: '456, User Colony, Pune',
//   });

//   const [isEditModalVisible, setIsEditModalVisible] = useState(false);
//   const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);

//   const handleEditProfile = (values) => {
//     setUser({ ...user, ...values });
//     setIsEditModalVisible(false);
//   };

//   const handleChangePassword = (values) => {
//     console.log('Password Changed:', values);
//     setIsPasswordModalVisible(false);
//   };

//   return (
//     <div style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
//       <Card
//         title="User Profile"
//         bordered={false}
//         style={{ width: 400, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
//       >
//         <p><strong>Name:</strong> {user.name}</p>
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Phone:</strong> {user.phone}</p>
//         <p><strong>Role:</strong> {user.role}</p>
//         <p><strong>Address:</strong> {user.address}</p>

//         <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
//           <Button type="primary" onClick={() => setIsEditModalVisible(true)} block>
//             Edit Profile
//           </Button>
//           <Button onClick={() => setIsPasswordModalVisible(true)} block>
//             Change Password
//           </Button>
//         </div>
//       </Card>

//       {/* Edit Profile Modal */}
//       <Modal
//         title="Edit Profile"
//         open={isEditModalVisible}
//         onCancel={() => setIsEditModalVisible(false)}
//         footer={null}
//       >
//         <Form onFinish={handleEditProfile} initialValues={user} layout="vertical">
//           <Form.Item name="name" label="Name" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>
//           <Form.Item name="email" label="Email" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>
//           <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
//             <Input />
//           </Form.Item>
//           <Form.Item name="address" label="Address">
//             <Input />
//           </Form.Item>
//           <Button type="primary" htmlType="submit" block>
//             Save Changes
//           </Button>
//         </Form>
//       </Modal>

//       {/* Change Password Modal */}
//       <Modal
//         title="Change Password"
//         open={isPasswordModalVisible}
//         onCancel={() => setIsPasswordModalVisible(false)}
//         footer={null}
//       >
//         <Form onFinish={handleChangePassword} layout="vertical">
//           <Form.Item name="oldPassword" label="Old Password" rules={[{ required: true }]}>
//             <Input.Password />
//           </Form.Item>
//           <Form.Item name="newPassword" label="New Password" rules={[{ required: true }]}>
//             <Input.Password />
//           </Form.Item>
//           <Form.Item name="confirmPassword" label="Confirm Password" rules={[{ required: true }]}>
//             <Input.Password />
//           </Form.Item>
//           <Button type="primary" htmlType="submit" block>
//             Change Password
//           </Button>
//         </Form>
//       </Modal>
//     </div>
//   );
// }

// export default UserProfile;




// import React, { useState } from 'react';
// import { Card } from 'antd';

// function UserProfile() {
//   const [user] = useState({
//     name: 'Rahul Sharma',
//     email: 'rahul@example.com',
//     phone: '9876543210',
//     role: 'User',
//     address: '456, User Colony, Pune',
//   });
//   return (
//     <div style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
//       <Card
//         title="User Profile"
//         bordered={false}
//         style={{ width: 400, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
//       >
//         <p><strong>Name:</strong> {user.name}</p>
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Phone:</strong> {user.phone}</p>
//         <p><strong>Role:</strong> {user.role}</p>
//         <p><strong>Address:</strong> {user.address}</p>
//       </Card>
//     </div>
//   );
// }

// export default UserProfile;



// import React, { useState } from 'react';
// import { Card } from 'antd';

// function UserProfileList() {

  
//   const [users] = useState([
//     {
//       id: 1,
//       name: 'Rahul Sharma',
//       email: 'rahul@example.com',
//       phone: '9876543210',
//       role: 'User',
//       address: '456, User Colony, Pune',
//     },
//     {
//       id: 2,
//       name: 'Priya Singh',
//       email: 'priya@example.com',
//       phone: '9123456789',
//       role: 'User',
//       address: '123, Garden View, Delhi',
//     },
//     {
//       id: 3,
//       name: 'Amit Patel',
//       email: 'amit@example.com',
//       phone: '9988776655',
//       role: 'User',
//       address: '321, Lake View, Mumbai',
//     },
//   ]);

//   return (
//     <div style={{ padding: '30px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
//       {users.map((user) => (
//         <Card
//           key={user.id}
//           title={`User Profile - ${user.name}`}
//           bordered={false}
//           style={{ width: 300, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
//         >
//           <p><strong>Name:</strong> {user.name}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Phone:</strong> {user.phone}</p>
//           <p><strong>Role:</strong> {user.role}</p>
//           <p><strong>Address:</strong> {user.address}</p>
//         </Card>
//       ))}
//     </div>
//   );
// }

// export default UserProfileList;






import React, { useState, useEffect } from 'react';
import { Card, message } from 'antd';
import axios from 'axios';

function UserProfileList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/register/');
        console.log("Fetched Users:", res.data);  // Debug

        // Filter users with role === 'user'
        const filtered = res.data.filter((u) => u.role.toLowerCase() === 'customer');
        setUsers(filtered);
      } catch (error) {
        console.error('Error fetching users:', error);
        message.error('Failed to fetch user profiles');
      }
    };

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: '30px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
      {users.length === 0 ? (
        <p>No user profiles available</p>
      ) : (
        users.map((user) => (
          <Card
            key={user.id}
            title={`User Profile - ${user.username || user.name}`}
            bordered={false}
            style={{ width: 300, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
          >
            <p><strong>Name:</strong> {user.username|| user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.contact}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Address:</strong> {user.address || 'N/A'}</p>
          </Card>
        ))
      )}
    </div>
  );
}

export default UserProfileList;






// import React from 'react';
// import '../Style/UserProfile.css'; // Make sure to create this CSS file

// const UserProfile = ({ user }) => {
//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <div className="profile-header">
//           <img
//             src={user.profile_picture || 'https://via.placeholder.com/100'} // fallback image
//             alt="Profile"
//             className="profile-img"
//           />
//           <h2>{user.name}</h2>
//           <p className="user-role">{user.role}</p>
//         </div>

//         <div className="profile-details">
//           <p><strong>Email:</strong> {user.email}</p>
//           <p><strong>Phone:</strong> {user.phone}</p>
//           <p><strong>Address:</strong> {user.address}</p>
//           <p><strong>City:</strong> {user.city || 'N/A'}</p>
//           <p><strong>Gender:</strong> {user.gender || 'N/A'}</p>
//           <p><strong>Joined On:</strong> {user.joined_date || 'N/A'}</p>
//         </div>

//         <div className="profile-actions">
//           <button className="edit-btn">Edit Profile</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserProfile;
