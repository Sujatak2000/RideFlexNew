import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import {
  MdDashboardCustomize, MdManageHistory, MdManageSearch,
} from 'react-icons/md';
import { AiTwotoneSchedule } from 'react-icons/ai';
import { LiaCcAmazonPay } from 'react-icons/lia';
import { LuLogOut } from 'react-icons/lu';
import { IoIosArrowDown, IoIosArrowForward } from 'react-icons/io';
// import './Style/Admin';
import './Style/UserDashboard_Sidebar.css';

export default function UserDashboard_Sidebar() {
  const navigate = useNavigate();                   // ← 1️⃣
  const [isOpenBranch, setIsOpenBranch] = useState(false);
  const [isOpenCar, setIsOpenCar] = useState(false);
  const [isOpenPayment, setIsOpenPayment] = useState(false);
  const [isOpenBooking, setIsOpenBooking] = useState(false);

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
              <MdDashboardCustomize />User Dashboard
            </Link>
          </li>
          <li><Link to="profile" className="link"><AiTwotoneSchedule /> Profile</Link></li>
          {/* <li><Link to="booking_user" className="link"><AiTwotoneSchedule /> Booking</Link></li> */}
          <li>
            <button
              className="menu-button"
              onClick={() => setIsOpenBooking(!setIsOpenBooking)}
            >
              <span><MdManageSearch /> Booking </span>
              {setIsOpenBooking ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </button>
            {setIsOpenBooking && (
              <ul className="submenu">
                <li><Link to="booking/my">➕ My Booking</Link></li>
                <li><Link to="booking/available">📋 Available Booking</Link></li>
              </ul>
            )}
          </li>   
          <li>
            <button
              className="menu-button"
              onClick={() => setIsOpenPayment(!isOpenPayment)}
            >
              <span><MdManageSearch /> Payment </span>
              {isOpenPayment ? <IoIosArrowDown /> : <IoIosArrowForward />}
            </button>
            {isOpenPayment && (
              <ul className="submenu">
                <li><Link to="payment/form">➕ Due Payment</Link></li>
                <li><Link to="payment/table">📋 Payment List</Link></li>
              </ul>
            )}
          </li>   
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
