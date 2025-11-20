import React from 'react';
import './Contact.css';
import { Card, Form, Input, Button, message } from 'antd';
import axios from 'axios';

function Contact() {
  const onFinish = async (values) => {
    try {
      await axios.post('http://localhost:8000/contact-us/', {
        your_name: values.your_name,
        your_email: values.your_email,
        phone_no: values.phone_no,
        your_msg: values.your_msg,
      });
      message.success('Message sent successfully!');
    } catch (error) {
      message.error('Failed to send message.');
    }
  };

  return (
    <div>
      <div className='c2'>
        <center>
          <h1>You can find us here</h1>
          <p>Find help for your quries here:</p>
        </center>

        <div className='c3'>
          <Card hoverable>
            <div className='log'>
              <Form onFinish={onFinish}>
                <Form.Item wrapperCol={{ span: 10 }} label='Your Name' name='your_name' rules={[{ required: true, message: 'Please enter your name' }]}>
                  <Input />
                </Form.Item>
                <Form.Item wrapperCol={{ span: 10 }} label='Your Mail' name='your_email' rules={[{ required: true, type: 'email', message: 'Enter valid email' }]}>
                  <Input />
                </Form.Item>
                <Form.Item wrapperCol={{ span: 10 }} label='Phone no.' name='phone_no' rules={[{ required: true, message: 'Please enter your phone number' }]}>
                  <Input />
                </Form.Item>
                <Form.Item wrapperCol={{ span: 10 }} label='Your msg' name='your_msg' rules={[{ required: true, message: 'Please enter your message' }]}>
                  <Input />
                </Form.Item>
                <Form.Item>
                  <center><Button htmlType='submit' type='primary'>Send Message</Button></center>
                </Form.Item>
              </Form>
            </div>
          </Card>
        </div>
      </div>

      <br /><br /><br /><br /><br /><br />

      <div className='Contact_div'>
        <h1 className='Contact_h'>Raipur</h1><br />
        <p>Kota Road, Near Disha College Raipur Chhattisgarh</p><br />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5018277670256!2d81.60810437503798!3d21.2515944804541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd860cf3c217%3A0x493efc4d076691fb!2sYashviTech%20IT%20Solution!5e0!3m2!1sen!2sin!4v1746511682607!5m2!1sen!2sin"
          width="400"
          height="400"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
