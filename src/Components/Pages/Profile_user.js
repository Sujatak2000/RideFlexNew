import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Modal, Form, Input, Row, Col } from 'antd';

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();

  const userId = localStorage.getItem('userid');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        console.log("Fetching user ID from localStorage:", userId);
        const res = await axios.get(`http://127.0.0.1:8000/register/${userId}`);
        console.log("Fetched user:", res.data);
        setUser(res.data);
      } catch (err) {
        console.error('❌ Error fetching user:', err);
      }
    };

    if (userId) {
      fetchUser();
    } else {
      console.warn("⚠️ No userId found in localStorage");
    }
  }, [userId]);

  const showEditModal = () => {
    form.setFieldsValue(user);
    setIsEditModalVisible(true);
  };

  const showPasswordModal = () => {
    passwordForm.resetFields();
    setIsPasswordModalVisible(true);
  };

  const handleEditSubmit = () => {
    form.validateFields().then((values) => {
      const updatedUser = { ...user, ...values };
      setUser(updatedUser);
      setIsEditModalVisible(false);
    });
  };

  const handlePasswordSubmit = () => {
    passwordForm.validateFields().then((values) => {
      console.log(`Password changed for ${user.name}:`, values);
      setIsPasswordModalVisible(false);
    });
  };

  // 🟡 UI fallback: Agar user data null hai
  if (!user) {
    return <p style={{ padding: '30px', color: 'red' }}>❌ User profile not found. Please login again.</p>;
  }

  return (
    <div style={{ padding: '30px' ,}}>
      <h2>User Profile</h2>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={18} md={12}>
          <Card
            title={user.name}
            bordered={false}
            actions={[
              <Button onClick={showEditModal}>Edit Profile</Button>,
              // <Button onClick={showPasswordModal}>Change Password</Button>,
            ]}
          > 
            <p><strong>Name:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.contact}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Address:</strong> {user.address}</p>
          </Card>
        </Col>
      </Row>

      {/* Edit Modal */}
      <Modal
        title="Edit Profile"
        open={isEditModalVisible}
        onOk={handleEditSubmit}
        onCancel={() => setIsEditModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="contact" label="Phone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Address" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        title="Change Password"
        open={isPasswordModalVisible}
        onOk={handlePasswordSubmit}
        onCancel={() => setIsPasswordModalVisible(false)}
      >
        <Form form={passwordForm} layout="vertical">
          <Form.Item name="oldPassword" label="Old Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="newPassword" label="New Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default UserDashboard;





// import React from 'react';
// import '../Style/Profile_user.css'; // Make sure to create this CSS file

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




// import React from 'react';
// import '../Style/Profile_user.css';

// const UserProfile = ({ user }) => {
//   if (!user) {
//     return <div className="profile-container"><p>Loading user profile...</p></div>;
//   }

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <div className="profile-header">
//           <img
//             src={user?.profile_picture || 'https://via.placeholder.com/100'} // fallback image
//             alt="Profile"
//             className="profile-img"
//           />
//           <h2>{user?.name || 'N/A'}</h2>
//           <p className="user-role">{user?.role || 'N/A'}</p>
//         </div>

//         <div className="profile-details">
//           <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
//           <p><strong>Phone:</strong> {user?.phone || 'N/A'}</p>
//           <p><strong>Address:</strong> {user?.address || 'N/A'}</p>
//           <p><strong>City:</strong> {user?.city || 'N/A'}</p>
//           <p><strong>Gender:</strong> {user?.gender || 'N/A'}</p>
//           <p><strong>Joined On:</strong> {user?.joined_date || 'N/A'}</p>
//         </div>

//         <div className="profile-actions">
//           <button className="edit-btn">Edit Profile</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserProfile;









