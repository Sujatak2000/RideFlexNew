import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, message } from 'antd';
import axios from 'axios';
import '../Style/Profile_staff.css';

function StaffProfileList() {
  const [staff, setStaff] = useState(null); // ⬅️ Only one staff user
  const [editingStaff, setEditingStaff] = useState(null);
  const [editingPasswordStaff, setEditingPasswordStaff] = useState(null);
  const [form] = Form.useForm();

  const staffId = localStorage.getItem('userid');

  useEffect(() => {
    if (staffId) {
      axios
        .get(`http://127.0.0.1:8000/register/${staffId}`)
        .then((res) => {
          setStaff(res.data);
        })
        .catch((err) => {
          console.error("Error fetching staff profile:", err);
          message.error("Failed to load staff profile");
        });
    }
  }, [staffId]);

  // const handleEditSubmit = (values) => {
  //   const updatedStaff = { ...staff, ...values };
  //   setStaff(updatedStaff);
  //   message.success('Profile Updated Successfully!');
  //   setEditingStaff(null);
  // };
  const handleEditSubmit = async (values) => {
  try {
    const response = await axios.put(`http://127.0.0.1:8000/register/${staffId}`, values);
    setStaff(response.data);
    message.success('Profile Updated Successfully!');
    setEditingStaff(null);
  } catch (error) {
    console.error("Update failed:", error);
    message.error("Failed to update profile");
  }
};


  // const handlePasswordSubmit = (values) => {
  //   console.log('Password Changed for:', staff.name, values);
  //   message.success('Password Changed Successfully!');
  //   setEditingPasswordStaff(null);
  // };
  const handlePasswordSubmit = async (values) => {
  if (values.newPassword !== values.confirmPassword) {
    message.error("New passwords do not match");
    return;
  }

  try {
    await axios.put(`http://127.0.0.1:8000/register/${staffId}/change_password/`, {
      old_password: values.currentPassword,
      new_password: values.newPassword,
    });
    message.success('Password Changed Successfully!');
    setEditingPasswordStaff(null);
  } catch (error) {
    console.error("Password change failed:", error);
    message.error("Failed to change password");
  }
};


  if (!staff) {
    return <p style={{ padding: '30px', color: 'red' }}>Loading profile...</p>;
  }

  return (
    <div className="staff-profile-wrapper">
      <Card className="staff-profile-card" title={`Staff Profile - ${staff.username}`}>
        {/* <div className="staff-avatar">
          <img src={staff.avatar || "https://via.placeholder.com/100"} alt="Avatar" />
        </div> */}
        {/* <h2>{staff.username}</h2> */}
        <p><strong>Name:</strong> {staff.username}</p>
        <p><strong>Email:</strong> {staff.email}</p>
        <p><strong>Phone:</strong> {staff.contact}</p>
        <p><strong>Role:</strong> {staff.role}</p>
        <p><strong>Address:</strong> {staff.address}</p>

        <div className="profile-buttons">
          <Button type="primary" onClick={() => { setEditingStaff(staff); form.setFieldsValue(staff); }}>
            Edit Profile
          </Button>
          {/* <Button type="default" onClick={() => setEditingPasswordStaff(staff)}>
            Change Password
          </Button> */}
        </div>
      </Card>

      {/* Edit Profile Modal */}
      <Modal
        title="Edit Profile"
        open={!!editingStaff}
        onCancel={() => setEditingStaff(null)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
          <Form.Item label="User Name" name="username" rules={[{ required: true }]}>
            <Input disabled/>
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Phone" name="contact" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Address" name="address">
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Change Password Modal
      <Modal
        title="Change Password"
        open={!!editingPasswordStaff}
        onCancel={() => setEditingPasswordStaff(null)}
        footer={null}
      >
        <Form layout="vertical" onFinish={handlePasswordSubmit}>
          <Form.Item label="Current Password" name="currentPassword" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item label="New Password" name="newPassword" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item label="Confirm Password" name="confirmPassword" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Change Password
            </Button>
          </Form.Item>
        </Form>
      </Modal> */}
    </div>
  );
}

export default StaffProfileList;






