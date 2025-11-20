// import React from 'react'
// import { Link } from 'react-router-dom'
// import './Header.css'
// import { BsFillPeopleFill } from "react-icons/bs";
// import { IoKey } from "react-icons/io5";
// import {Row,Col} from 'antd'
// import { FaFacebookF } from "react-icons/fa6";
// import { Color } from 'antd/es/color-picker';
// import { IoLogoTwitter } from "react-icons/io5";
// import { FaWhatsapp } from "react-icons/fa";
// function Header() {
//   return (
  
   
//     <div style={{
//       backgroundColor:'#ff9100',
//       height: '5vh',
//       width: '100%'
//   }}>
//       <Row style={{padding:'8px'}}>
//         <Col  span={16} style={{color:'white'}}>
//         <span style={{marginLeft:"30px"}}>+91 999-333-7985</span>
//         <span style={{marginLeft:"30px"}}>info@rideflex.com</span>
//         </Col>
//         <Col  span={5} style={{color:'white',display:'flex', justifyContent:'space-between'}}>
//         <span><FaFacebookF /></span>
//         <span><IoLogoTwitter /></span>
//         <span><FaWhatsapp /></span>
//         <Link to='/Register' className='Header_Link'><span style={{marginLeft:"30px"}}><BsFillPeopleFill /> REGISTER</span></Link>
//         <Link to='/login'><span style={{marginLeft:"30px"}}><IoKey /> LOGIN</span></Link>
//         </Col>
//       </Row>
//       {/* <div className='main_m'>
//         <ul className='u' >
//           <li>+91 999-333-7985</li>
//           <li>info@rideflex.com</li>
//         </ul>
//       </div>
//       <div className='main_m'>
//         <ul className='u'>
//           <li><BsFillPeopleFill /> REGISTER</li>
//           <li><IoKey /> LOG IN</li>
//         </ul>
//       </div> */}
//     </div>

//   )
// }

// export default Header


import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

import { BsFillPeopleFill } from "react-icons/bs";
import { IoKey } from "react-icons/io5";
import { FaFacebookF } from "react-icons/fa6";
import { IoLogoTwitter } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";

function Header() {
  return (
    <div className="header-container">
      <div className="header-left">
        <span>+91 999-333-7985</span>
        <span>info@rideflex.com</span>
      </div>

      <div className="header-right">
        <span><FaFacebookF /></span>
        <span><IoLogoTwitter /></span>
        <span><FaWhatsapp /></span>

        <Link to="/Register" className="header-link">
          <BsFillPeopleFill /> REGISTER
        </Link>

        <Link to="/login" className="header-link">
          <IoKey /> LOGIN
        </Link>
      </div>
    </div>
  );
}

export default Header;
