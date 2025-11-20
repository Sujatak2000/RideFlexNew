// import React from 'react';
// import { Form, Input, Button, Select, Checkbox, message } from 'antd';
// import axios from 'axios';
// import './Register.css';

// const { Option } = Select;

// function Register() {
//   const [form] = Form.useForm();

//   const onFinish = async (values) => {
//     console.log('Form Values:', values);
//     try {
//       const response = await axios.post('http://127.0.0.1:8000/register/', values);
//       console.log(response.data);
//       message.success('Registration Successful!');
//       form.resetFields();
//     } catch (error) {
//       console.error(error);
//       message.error('Registration Failed!');
//     }
//   };

//   return (
//     <div className="Register_main_div">
//       <div className="Register_container">
//         <h1>Registration Form</h1>
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={onFinish}
//         >
//           <Form.Item label="Username" name="username" rules={[{ required: true, message: 'Please enter username' }]}>
//             <Input prefix={<i className="fas fa-user"></i>} />
//           </Form.Item>

//           <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter password' }]}>
//             <Input.Password prefix={<i className="fas fa-lock"></i>} />
//           </Form.Item>
// {/* 
//           <Form.Item label="First Name" name="first_name">
//             <Input />
//           </Form.Item>

//           <Form.Item label="Last Name" name="last_name">
//             <Input />
//           </Form.Item> */}

//           <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
//             <Input prefix={<i className="fas fa-envelope"></i>} />
//           </Form.Item>

//           <Form.Item label="Gender" name="gender" rules={[{ required: true, message: 'Please select gender' }]}>
//             <Select placeholder="Select Gender">
//               <Option value="male">Male</Option>
//               <Option value="female">Female</Option>
//             </Select>
//           </Form.Item>

//           <Form.Item label="Role" name="role" rules={[{ required: true, message: 'Please select role' }]}>
//             <Select placeholder="Select Role">
//               <Option value="customer">Customer</Option>
//               <Option value="staff">Staff</Option>
//               <Option value="admin">Admin</Option>
//             </Select>
//           </Form.Item>

//           <Form.Item label="Contact Number" name="contact">
//             <Input maxLength={10} />
//           </Form.Item>

//           <Form.Item label="Address" name="address">
//             <Input.TextArea rows={3} />
//           </Form.Item>

//           <Form.Item name="tc" valuePropName="checked" rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject('You must accept terms & conditions') }]}>
//             <Checkbox>I accept the Terms & Conditions</Checkbox>
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block>
//               Register
//             </Button>
//           </Form.Item>
//         </Form>
//       </div>
//     </div>
//   );
// }

// export default Register;






import React from 'react';
import { Form, Input, Button, Select, Checkbox, message, Row, Col } from 'antd';
import axios from 'axios';
import './Register.css';

const { Option } = Select;

function Register() {
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    console.log('Form Values:', values);
    try {
      const response = await axios.post('http://127.0.0.1:8000/register/', values);
      alert("Register Successfully")
      console.log(response.data);
      message.success('Registration Successful!');
      form.resetFields();
    } catch (error) {
      console.error(error);
      message.error('Registration Failed!');
    }
  };

  

  return (
    <div className="Register_main_div">
      <div className="Register_container">
        <h1>Registration Form</h1>
        <Form form={form} layout="vertical" onFinish={onFinish}>

          {/* Username & Password */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Username" name="username" rules={[{ required: true, message: 'Please enter username' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter password' }]}>
                <Input.Password />
              </Form.Item>
            </Col>
          </Row>

          {/* Email & Gender */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Please enter valid email' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Gender" name="gender" rules={[{ required: true, message: 'Please select gender' }]}>
                <Select placeholder="Select Gender">
                  <Option value="male">Male</Option>
                  <Option value="female">Female</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* Role & Contact Number */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Role" name="role" rules={[{ required: true, message: 'Please select role' }]}>
                <Select placeholder="Select Role">
                  <Option value="customer">Customer</Option>
                  <Option value="staff">Staff</Option>
                  <Option value="admin">Admin</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              {/* <Form.Item label="Contact Number" name="contact">
                <Input maxLength={10} />
              </Form.Item> */}
              <Form.Item
                label="Contact Number"
                name="contact"
                rules={[
                  { required: true, message: 'Please enter contact number' },
                  { pattern: /^\d{10}$/, message: 'Enter valid 10-digit number' }
                ]}
              >
                <Input maxLength={10} />
              </Form.Item>

            </Col>
          </Row>

          {/* Address */}
          <Form.Item label="Address" name="address">
            <Input.TextArea rows={3} />
          </Form.Item>

          {/* Terms & Conditions */}
          <Form.Item name="tc" valuePropName="checked" rules={[
            {
              validator: (_, value) =>
                value ? Promise.resolve() : Promise.reject('You must accept terms & conditions'),
            },
          ]}>
            <Checkbox>I accept the Terms & Conditions</Checkbox>
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button className='R_button' htmlType="submit" block>
              Register
            </Button>
          </Form.Item>

        </Form>
      </div>
    </div>
  );
}

export default Register;

