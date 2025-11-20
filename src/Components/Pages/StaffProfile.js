import React, { useState, useEffect } from 'react';
import { Card, message } from 'antd';
import axios from 'axios';

function StaffProfileList() {
  const [staffList, setStaffList] = useState([]);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/register');
        console.log("Fetched from backend:", res.data); // debug

        const staffOnly = res.data.filter(user => user.role.toLowerCase() === 'staff');
        setStaffList(staffOnly);
      } catch (error) {
        console.error('Error fetching staff:', error);
        message.error('Failed to fetch staff profiles');
      }
    };

    fetchStaff();
  }, []);

  return (
    <div style={{ padding: '30px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
      {staffList.length === 0 ? (
        <p>No staff profiles available</p>
      ) : (
        staffList.map((staff) => (
          <Card
            key={staff.id}
            title={`Staff Profile - ${staff.username || staff.name}`}
            bordered={false}
            style={{ width: 300, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
          >
            <p><strong>Name:</strong> {staff.username || staff.name}</p>
            <p><strong>Email:</strong> {staff.email}</p>
            <p><strong>Phone:</strong> {staff.contact}</p>
            <p><strong>Role:</strong> {staff.role}</p>
            <p><strong>Branch:</strong> {staff.branches || "N/A"}</p>
            <p><strong>Address:</strong> {staff.address || "N/A"}</p>
          </Card>
        ))
      )}
    </div>
  );
}

export default StaffProfileList;
