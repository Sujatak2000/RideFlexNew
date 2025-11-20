// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { Card, Button, Modal, Form, Input, message } from 'antd';

// function AdminProfile() {
//   const [admin, setAdmin] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isEditModalVisible, setIsEditModalVisible] = useState(false);
//   const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);

//   useEffect(() => {
//     const fetchAdmin = async () => {
//       try {
//         const res = await axios.get('http://127.0.0.1:8000/register/');
//         // Find the user with role 'admin' or 'administrator'
//         const adminUser = res.data.find(user => 
//           user.role.toLowerCase() === 'admin' || 
//           user.role.toLowerCase() === 'administrator'
//         );
        
//         if (adminUser) {
//           setAdmin(adminUser);
//         } else {
//           message.error('No admin user found');
//         }
//       } catch (err) {
//         console.error('Error fetching admin:', err);
//         message.error('Failed to fetch admin data');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAdmin();
//   }, []);

//   const handleEditProfile = async (values) => {
//     try {
//       // Assuming your API has an endpoint to update user details
//       await axios.put(`http://127.0.0.1:8000/register/${admin.id}/`, values);
//       setAdmin({ ...admin, ...values });
//       setIsEditModalVisible(false);
//       message.success('Profile updated successfully');
//     } catch (err) {
//       console.error('Error updating profile:', err);
//       message.error('Failed to update profile');
//     }
//   };

//   const handleChangePassword = async (values) => {
//     try {
//       // Assuming your API has an endpoint to change password
//       await axios.post(`http://127.0.0.1:8000/change-password/`, {
//         ...values,
//         userId: admin.id
//       });
//       setIsPasswordModalVisible(false);
//       message.success('Password changed successfully');
//     } catch (err) {
//       console.error('Error changing password:', err);
//       message.error('Failed to change password');
//     }
//   };

//   if (loading) {
//     return <div>Loading admin profile...</div>;
//   }

//   if (!admin) {
//     return <div>No admin user found</div>;
//   }

//   return (
//     <div style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
//       <Card
//         title="Admin Profile"
//         variant="borderless"
//         style={{ width: 400, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
//       >
//         <p><strong>Name:</strong> {admin.firstname}</p>
//         <p><strong>Email:</strong> {admin.email}</p>
//         <p><strong>Phone:</strong> {admin.phone}</p>
//         <p><strong>Role:</strong> {admin.role}</p>
//         {admin.address && <p><strong>Address:</strong> {admin.address}</p>}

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
//         <Form onFinish={handleEditProfile} initialValues={admin} layout="vertical">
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

// export default AdminProfile;






import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Button, Modal, Form, Input, message } from 'antd';

function AdminProfile() {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);

  const adminId = localStorage.getItem("userid"); // 🟡 Logged-in admin ID

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/register/${adminId}`);
        setAdmin(res.data);
      } catch (err) {
        console.error('Error fetching admin:', err);
        message.error('Failed to fetch admin data');
      } finally {
        setLoading(false);
      }
    };

    if (adminId) {
      fetchAdmin();
    } else {
      setLoading(false);
      message.error("No admin ID found. Please login again.");
    }
  }, [adminId]);

  const handleEditProfile = async (values) => {
    try {
      await axios.put(`http://127.0.0.1:8000/register/${admin.id}/`, values);
      setAdmin({ ...admin, ...values });
      setIsEditModalVisible(false);
      message.success('Profile updated successfully');
    } catch (err) {
      console.error('Error updating profile:', err);
      message.error('Failed to update profile');
    }
  };

  // const handleChangePassword = async (values) => {
  //   try {
  //     await axios.post(`http://127.0.0.1:8000/change-password/`, {
  //       ...values,
  //       userId: admin.id,
  //     });
  //     setIsPasswordModalVisible(false);
  //     message.success('Password changed successfully');
  //   } catch (err) {
  //     console.error('Error changing password:', err);
  //     message.error('Failed to change password');
  //   }
  // };

  if (loading) {
    return <div>Loading admin profile...</div>;
  }

  if (!admin) {
    return <div>No admin data found. Please login again.</div>;
  }

  return (
    <div style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
      <Card
        title="Admin Profile"
        variant="borderless"
        style={{ width: 400, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
      >
        <p><strong>Name:</strong> {admin.username || admin.firstname}</p>
        <p><strong>Email:</strong> {admin.email}</p>
        <p><strong>Phone:</strong> {admin.contact}</p>
        <p><strong>Role:</strong> {admin.role}</p>
        {admin.address && <p><strong>Address:</strong> {admin.address}</p>}

        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <Button type="primary" onClick={() => setIsEditModalVisible(true)} block>
            Edit Profile
          </Button>
          {/* <Button onClick={() => setIsPasswordModalVisible(true)} block>
            Change Password
          </Button> */}
        </div>
      </Card>

      {/* Edit Modal */}
      <Modal
        title="Edit Profile"
        open={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        footer={null}
      >
        <Form onFinish={handleEditProfile} initialValues={admin} layout="vertical">
          <Form.Item name="username" label="username" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="contact" label="contact" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Address">
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Save Changes
          </Button>
        </Form>
      </Modal>

      {/* Change Password Modal */}
      {/* <Modal
        title="Change Password"
        open={isPasswordModalVisible}
        onCancel={() => setIsPasswordModalVisible(false)}
        footer={null}
      >
        <Form onFinish={handleChangePassword} layout="vertical">
          <Form.Item name="oldPassword" label="Old Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="newPassword" label="New Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="confirmPassword" label="Confirm Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Change Password
          </Button>
        </Form>
      </Modal> */}
    </div>
  );
}

export default AdminProfile;
