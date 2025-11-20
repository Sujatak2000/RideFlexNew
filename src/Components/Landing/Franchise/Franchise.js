import React from 'react'
import './Franchise.css'
import { Card } from 'antd'
import { FaRegHandshake } from "react-icons/fa6";
import { GiRoad } from "react-icons/gi";
import { CiBadgeDollar } from "react-icons/ci";
import { Button, Flex } from 'antd';
import { IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
function Franchise() {
  return (
    <div>
      <div>
        <h1 className='Franchise_head'>Welcome to RideFlex – The Premier Self-Drive Car Rental Franchise</h1>
        <p className='Franchise_p1'>Drive Your Business Forward with RideFlex</p>
      </div>
      <div className='Franchise_div'>
        <p className='Franchise_p2'>
          At <span className='Franchise_span'>RideFlex</span>, we are excited to see our self-drive car rental services expanding to new cities and regions. With a growing network of successful franchises, we’re providing entrepreneurs the opportunity to join our proven business model and take part in a flourishing market.<br></br><br></br>

          Whether you’re looking to bring <span className='Franchise_span'>RideFlex</span> to your city or are interested in being part of our National network, we have the infrastructure, support, and resources to help you succeed.<br></br><br></br>

          Our franchise locations span across major cities of India's destinations. As demand for self-drive car rentals continues to rise, we are constantly seeking passionate franchisees who want to grow their own businesses under the Trippy brand.
        </p>
      </div><br></br>
      <div className='Franchise_div1'>
        <h1 Franchise_h>Why Choose to Open a Trippy Franchise?</h1>
        <div className='Franchise_div2'>
          <Card hoverable className='Franchise_c1'>
            <center><div className='Franchise_div3'>
              <FaRegHandshake size={60} />
            </div></center><br></br>
            <p className='Franchise_p3'>PROVEN BUSINESS MODEL</p><br></br>
            <p> We provide a tried-and-tested system that you can follow to run your business efficiently </p>
          </Card>
          <Card hoverable className='Franchise_c1'>
            <center><div className='Franchise_div3'>
              <CiBadgeDollar size={60} />
            </div></center><br></br>
            <p className='Franchise_p3'>HIGH DEMAND</p><br></br>
            <p>With the rise in demand for flexible and cost-effective travel solutions, the self-drive car rental sector is booming.</p>
          </Card>
          <Card hoverable className='Franchise_c1'>
            <center><div className='Franchise_div3'>
              <GiRoad size={60} />
            </div></center><br></br>
            <p className='Franchise_p3'>COMPREHENSIV SUPPORT</p><br></br>
            <p>From training and marketing to ongoing operations support, we ensure you have all the tools you need to succeed.</p>
          </Card>
        </div>
        <div className='Franchise_div4'>
          <h1 className='Franchise_h1'>Ready to Drive Your Future?</h1><br></br>
          <p className='Franchise_p1'>
            Get in touch with us today to discuss how you can open a Trippy franchise in your city or country. Our team is here to provide you with all the information you need to get started</p>
          <br></br><br></br>
          <Button className='Franchise_button'>Call 9354554562</Button>
          <Button className='Franchise_button1'>Contact Via WhatsApp</Button>
        </div>
        <div className='Franchise_div4_1'>
          <h1>Currently Operating in These Locations</h1><br></br>
          <div className='Franchise_main_div'>
            <div className='Franchise_div5'>
              <center><h1 className='Franchise_color'>Raipur</h1></center>
              <p className='Franchise_p'> <IoCall /> 9617688882</p>
              <p className='Franchise_p'> <FaLocationDot /> Nam Nagar Nigam Colony, Samta Colony Main Road, Krishna Adlabs Chowk, Raipur</p>
            </div>
            <div className='Franchise_div5'>
              <center><h1 className='Franchise_color'>Bhilai</h1></center>
              <p className='Franchise_p'><IoCall /> 9632562554</p>
              <p className='Franchise_p'><FaLocationDot /> Block 306, Sai Villas Apartment, Janjgiri, Bhilai Charoda, Durg, Chhattisgarh, 490025</p>
            </div>
          </div>
          <div className='Franchise_main_div'>
          <div className='Franchise_div5'>
            <center><h1 className='Franchise_color'>Durg</h1></center>
            <p className='Franchise_p'><IoCall /> 7529621356</p>
            <p className='Franchise_p'><FaLocationDot /> Near shitla hotel ,joyti convent school jagdalpur
              Near shitla hotel ,joyti convent school jagdalpur</p>
          </div>
          <div className='Franchise_div5'>
            <center><h1 className='Franchise_color'>Bilaspur</h1></center>
            <p className='Franchise_p'><IoCall /> 7556122664</p>
            <p className='Franchise_p'><FaLocationDot /> Shop no.3 Opp new orbit report Near RK circle</p>
          </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Franchise