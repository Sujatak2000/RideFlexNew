import React from 'react';
import './Footer.css';
import img from './small_car.jpg';
import { IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";

function Footer() {
  return (
    <div className='footer-main'>
      <div className='footer-header'>
        <h1>Our Branches</h1>
      </div>

      <div className='branches-container'>
        <div className='footer_font'>
          <p>Raipur</p>
          <p><IoCall /> 9824525468</p>
          <p><FaLocationDot /> Purani Basati, Mahamaya Temple, Raipur, Chhattisgarh</p>
        </div>
        <div>
          <p>Durg</p>
          <p><IoCall /> 7124525468</p>
          <p><FaLocationDot /> Durga Chowk, Durg, Chhattisgarh</p>
        </div>
        <div>
          <p>Bilaspur</p>
          <p><IoCall /> 9224525468</p>
          <p><FaLocationDot /> Lili Chowk, Bilaspur, Chhattisgarh</p>
        </div>
        <div>
          <p>Mahasamund</p>
          <p><IoCall /> 7124525468</p>
          <p><FaLocationDot /> Basant Vihar, Mahasamund, Chhattisgarh</p>
        </div>
      </div>

      <hr className='divider' />

      <div className='footer-bottom'>
        <div className='footer-links'>
          <h1>Links</h1>
          <div className='links-columns'>
            <div>
              <p>Home</p>
              <p>About Us</p>
              <p>Choose Car</p>
              <p>Safety Tips</p>
            </div>
            <div>
              <p>T&C</p>
              <p>Franchise</p>
              <p>Contact Us</p>
            </div>
          </div>
        </div>

        <div className='recent-cars'>
          <h1>Recent Cars</h1>
          <div className='recent-cars-top'>
            <div className='car-item'>
              <div className='car-image-container'>
                <img className='car-image_footer' src={img} alt="Tata Altroz" />
              </div>
              <div><p>Tata Motors ALTROZ</p></div>
            </div>

            <div className='car-item'>
              <div className='car-image-container'>
                <img className='car-image_footer' src={img} alt="Mahindra Thar" />
              </div>
              <div><p>Mahindra Thar</p></div>
            </div>
          </div>

          <div className='recent-cars-bottom'>
            <div className='car-item'>
              <div className='car-image-container'>
                <img className='car-image_footer' src={img} alt="Scorpio Mahindra" />
              </div>
              <div><p>Scorpio Mahindra</p></div>
            </div>

            <div className='car-item'>
              <div className='car-image-container'>
                <img className='car-image_footer' src={img} alt="Maruti Suzuki" />
              </div>
              <div><p>Maruti Suzuki</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
