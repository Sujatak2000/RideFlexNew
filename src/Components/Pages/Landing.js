import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from '../Landing/Home/Home';
import Header from '../Landing/Super_Header/Header'
import SubHeader from '../Landing/Sub_Header/Sub_Header';
import About from '../Landing/About Us/About'
import Footer from '../Landing/Footer/Footer';
import Contact from '../Landing/Contact/Contact'
import ChooseCar from '../Landing/Choose_Car/Choose'
import Register from '../Landing/Register/Register'
import Safety from '../Landing/Safety_Tips/Safety'
import TC from '../Landing/T&C/T&C'
import Frenchise from '../Landing/Franchise/Franchise'
import Login from '../Landing/Log_in/Log'
import ResetPassword from '../Landing/ResetPassword';
function Landing() {
  return (
    <div>
      <Header />
      <SubHeader />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/choose' element={<ChooseCar />} />
        <Route path='/Register' element={<Register />} />
        <Route path='/Safety' element={<Safety />} />
        <Route path='/TC' element={<TC />} />
        <Route path='/Franchise' element={<Frenchise />} />
        <Route path='/Login' element={<Login />} />
          <Route path="/reset-password/:uidb64/:token" element={<ResetPassword />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default Landing