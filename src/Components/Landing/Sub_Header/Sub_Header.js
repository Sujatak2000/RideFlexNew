

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Sub_Header.css';
import img from './logo.png';

function Sub_Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on link click
  const closeMenu = () => setMenuOpen(false);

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
        <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
        <li><Link to="/Safety" onClick={closeMenu}>SAFETY TIPS</Link></li>
        <li><Link to="/TC" onClick={closeMenu}>T&C</Link></li>
        <li><Link to="/Franchise" onClick={closeMenu}>FRANCHISE</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>CONTACT US</Link></li>
      </ul>
    </nav>
  );
}

export default Sub_Header;
