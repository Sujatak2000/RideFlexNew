// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/ViewBranch.css';

// function ViewBranch() {
//   const [branches, setBranches] = useState([]);

//   useEffect(() => {
//     const fetchBranches = async () => {
//       try {
//         const res = await axios.get('http://127.0.0.1:8000/branches/');
//         setBranches(res.data);
//       } catch (err) {
//         console.error('Error fetching branches:', err);
//       }
//     };

//     fetchBranches();
//   }, []);

//   return (
//     <div className="view-branch-container">
//       <h2>View Branches</h2>
//       <table className="branch-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Branch Name</th>
//             <th>Location</th>
//             <th>Contact</th>
//             <th>Email</th>
//             <th>Opening Hours</th>
//           </tr>
//         </thead>
//         <tbody>
//           {branches.length > 0 ? (
//             branches.map((branch) => (
//               <tr key={branch.id}>
//                 <td>{branch.id}</td>
//                 <td>{branch.name}</td>
//                 <td>{branch.location}</td>
//                 <td>{branch.contact}</td>
//                 <td>{branch.email}</td>
//                 <td>{branch.open_hours}</td> {/* API field name yahi hona chahiye */}
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="6">No Branches Found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ViewBranch;







import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Modal, Input, Form } from 'antd';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const ViewBranches = () => {
  const [branches, setBranches] = useState([]);
  const [editingBranch, setEditingBranch] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // 🔄 Data fetch karne ka function
  const fetchBranches = async () => {
    const res = await axios.get('http://localhost:8000/api/branches');
    setBranches(res.data);
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  // ❌ Delete function
  // const handleDelete = async (id) => {
  //   await axios.delete(`http://localhost:8000/api/branches/${id}`);
  //   fetchBranches(); // refresh data
  // };
// const handleDelete = async (id) => {
//   try {
//     await axios.delete(`http://localhost:8000/api/branches/${id}/`);
//     fetchBranches(); // refresh after delete
//   } catch (err) {
//     console.error('❌ Error deleting branch:', err);
//   }
// };
const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:8000/api/branches/${id}/`);
    toast.success('🗑️ Branch deleted successfully!');
    fetchBranches();
  } catch (err) {
    console.error(err);
    toast.error('❌ Failed to delete branch');
  }
};

  // ✏️ Edit modal kholna
  const showEditModal = (branch) => {
    setEditingBranch(branch);
    setIsModalVisible(true);
  };

  // ✅ Update ka function
  // const handleUpdate = async (values) => {
  //   console.log(values)
  //   // await axios.put(`http://localhost:8000/api/branches/${editingBranch.id}`, values);
  //   await axios.put(`http://localhost:8000/api/branches/${editingBranch.id}/`, values);

  //   setIsModalVisible(false);
  //   fetchBranches();
  // };
const handleUpdate = async (values) => {
  try {
    await axios.put(`http://localhost:8000/api/branches/${editingBranch.id}/`, values);
    toast.success('✅ Branch updated successfully!');
    setIsModalVisible(false);
    fetchBranches();
  } catch (err) {
    console.error(err);
    toast.error('❌ Failed to update branch');
  }
};

  // 📋 Table ke columns define kiye hain
  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Branch Name', dataIndex: 'name' },
    { title: 'Location', dataIndex: 'location' },
    { title: 'Contact', dataIndex: 'contact' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Opening Hours', dataIndex: 'open_hours' },
    {
      title: 'Actions',
      render: (_, record) => (
        <>
          <Button onClick={() => showEditModal(record)} type="primary" style={{ marginRight: 8 }}>
            Update
          </Button>
          <Button onClick={() => handleDelete(record.id)} danger>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: 'center' }}>View Branches</h2>
      <Table dataSource={branches} columns={columns} rowKey="id" />
 <ToastContainer position="top-right" autoClose={3000} />
      {/* 📝 Edit Modal */}
      <Modal
        visible={isModalVisible}
        title="Update Branch"
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form initialValues={editingBranch} onFinish={handleUpdate} layout="vertical">
          <Form.Item name="name" label="Branch Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="location" label="Location" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="contact" label="Contact" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="open_hours" label="Opening Hours" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Button htmlType="submit" type="primary">Update</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default ViewBranches;

