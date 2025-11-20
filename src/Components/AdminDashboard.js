import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import {
  MdDashboardCustomize, MdManageHistory, MdManageSearch,
} from 'react-icons/md';
import { AiTwotoneSchedule } from 'react-icons/ai';
import { LiaCcAmazonPay } from 'react-icons/lia';
import { LuLogOut } from 'react-icons/lu';
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io';
import './Style/AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();                   // ← 1️⃣
  const [isOpenBranch, setIsOpenBranch] = useState(false);
  const [isOpenCar, setIsOpenCar] = useState(false);
  const [isOpenProfile, setIsOpenProfile] = useState(false);

  // 2️⃣ logout helper
  const handleLogout = () => {
    localStorage.removeItem('role');   // jo bhi key store ki ho
    navigate('/login', { replace: true });  // redirect & replace history
  };

  

  return (
    <div className="admin-layout">         {/*  ➜ flex container */}
      {/* ----------  sidebar  ---------- */}
      <aside className="sidebar">
        <div className="logo">
          <h2> RideFlex</h2>
        </div>

        <ul>
          {/* Dashboard */}
          <li>
            <Link to="" className="link">  {/* empty = index route */}
              <MdDashboardCustomize />Admin Dashboard
            </Link>
          </li>

          {/* Manage Branch */}
          <li>
            <button
              className="menu-button"
              onClick={() => setIsOpenBranch(!isOpenBranch)}
            >
              <span><MdManageHistory /> Manage Branch</span>
              {isOpenBranch ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </button>
            {isOpenBranch && (
              <ul className="submenu">
                <li><Link to="branch/add">➕ Add Branch</Link></li>
                <li><Link to="branch/view">📋 View Branch</Link></li>
              </ul>
            )}
          </li>


          {/* Manage Car */}
          <li>
            <button
              className="menu-button"
              onClick={() => setIsOpenCar(!isOpenCar)}
            >
              <span><MdManageSearch /> Manage Car</span>
              {isOpenCar ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </button>
            {isOpenCar && (
              <ul className="submenu">
                <li><Link to="car/add">➕ Add Car</Link></li>
                <li><Link to="car/view">📋 View Car</Link></li>
              </ul>
            )}
          </li>

          
          {/* Profile */}
          <li>
            <button
              className="menu-button"
              onClick={() => setIsOpenProfile(!isOpenProfile)}
            >
              <span><MdManageHistory /> Profile</span>
              {isOpenProfile ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </button>
            {isOpenProfile && (
              <ul className="submenu">
                <li><Link to="profile/admin">➕ Admin Profile</Link></li>
                <li><Link to="profile/staff">📋 Staff Profile</Link></li>
                <li><Link to="profile/user">📋 User Profile</Link></li>
              </ul>
            )}
          </li>

          <li><Link to="booking" className="link"><AiTwotoneSchedule /> Booking</Link></li>
          <li><Link to="payment" className="link"><LiaCcAmazonPay /> Payment</Link></li>
        </ul>
        <button className="logout-button" onClick={handleLogout}>
          <LuLogOut /> Logout
        </button>
      </aside>

      {/* ----------  main content  ---------- */}
      <main className="content-wrap">
        <Outlet />   {/* everything from nested routes renders here */}
      </main>
    </div>
  );
}
