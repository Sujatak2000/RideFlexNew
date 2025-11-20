// import React from 'react';
// import './Sub_Header.css';
// import { Link } from 'react-router-dom';
// import img from './Black and White Simple Elegant Car Service Logo.png';

// function Sub_Header() {
//   return (
//     <div>
//       <ul className='sub-header'>
//         <div className='logo-container'>
//           <img className='logo-image' src={img} alt="logo" />
//         </div>
//         <div className='nav-links'>
//           <li><Link to='/'>HOME</Link></li>
//           {/* <li><Link to='/choose'>CHOOSE CAR</Link></li> */}
//           <li><Link to='/Safety'>SAFETY TIPS</Link></li>
//           <li><Link to='/TC'>T&C</Link></li>
//           <li><Link to='/Franchise'>FRANCHISE</Link></li>
//           <li><Link to='/contact'>CONTACT US</Link></li>
//         </div>
//       </ul>
//     </div>
//   );
// }

// export default Sub_Header;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Sub_Header.css';
import img from './Black and White Simple Elegant Car Service Logo.png';

function Sub_Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sub-header">
      <div className="logo-container">
        <img src={img} alt="logo" className="logo-image" />
      </div>

      {/* Hamburger button */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/">HOME</Link></li>
        <li><Link to="/Safety">SAFETY TIPS</Link></li>
        <li><Link to="/TC">T&C</Link></li>
        <li><Link to="/Franchise">FRANCHISE</Link></li>
        <li><Link to="/contact">CONTACT US</Link></li>
      </ul>
    </nav>
  );
}

export default Sub_Header;
