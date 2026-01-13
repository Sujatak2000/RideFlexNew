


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
