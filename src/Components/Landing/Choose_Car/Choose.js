import React from 'react'
import './Choose.css'
import { Link } from 'react-router-dom'
import { Form, Input, Button } from 'antd';

function Choose() {
  function Register(a) {
    localStorage.setItem("register", JSON.stringify(a))
  }
  return (
    <div className='Choose_main_div'>
      <div className='d_1'>
        <h1 className='head_1'>Book a car</h1>
        <h1 className='head_2'>A reliable way to travel!</h1>
      </div>
      <div className='Choose_d2'>
        <Form>
          <div className='Choose_div1'>
            <div className='Choose_div_new'>
              <label className='Choose_lebel1'>SELECT CITY</label><br></br>
              <select className='Choose_type'>
                <option>SELECT CITY</option>
                <option>RAIPUR(CHHATTISGARH)</option>
                <option>BHILAI(CHHATTISGARH)</option>
                <option>JAGDALPUR(CHHATTISGARH)</option>
                <option>UDAIPUR(RAJSTHAN)</option>
              </select>
            </div>
            <div className='Choose_div_new1'>
              <label className='Choose_lebel1'>SELECT BRAND OF CITY</label><br></br>
              <select className='Choose_type'>
                <option>SELECT CITY</option>
                <option>RAIPUR(CHHATTISGARH)</option>
                <option>BHILAI(CHHATTISGARH)</option>
                <option>JAGDALPUR(CHHATTISGARH)</option>
                <option>UDAIPUR(RAJSTHAN)</option>
              </select>
            </div>
          </div>

          <div className='Choose_div1'>
          <div className='Choose_div1'>
          <div className='Choose_div4'>
            <label className='Choose_lebel1'>PICKUP DATE</label><br></br>
            <input type='date' className='Choose_type2'></input>
          </div>
          <div className='Choose_div5'>
            <label className='Choose_lebel1'>PICKUP TIME</label><br></br>
            <input type='time' className='Choose_type2'/>
          </div>
          </div>
          
          
          <div className='Choose_div1'>
          <div className='Choose_div6'>
            <label className='Choose_lebel1'>DROP DATE</label><br></br>
            <input type='date' className='Choose_type3'/>
          </div>
          <div className='Choose_div7'>
            <label className='Choose_lebel1'>DROP TIME</label><br></br>
            <input type='time' className='Choose_type3'/>
          </div>
          </div>
          </div>


          <div className='Choose_div1'>
          <div className='Choose_div2'>
            <label className='Choose_lebel1'>TRANSMISSION</label><br></br>
            <select className='Choose_type'>
              <option>SELECT TRANSMISSION</option>
              <option>AUTOMATIC</option>
              <option>MANUAL</option>
            </select>
          </div>
          <div className='Choose_div5'>
            <label className='Choose_lebel1'>CATEGORY</label><br></br>
            <select className='Choose_type'>
              <option>SELECT CATEGORY</option>
              <option>MUV</option>
              <option>HATCHBACK</option>
              <option>SUV</option>
              <option>MINISUV</option>
            </select>
          </div>
          </div>


          <button className='Choose_button'>SEARCH CARS</button>
        </Form>
      </div>
    </div>
  )
}

export default Choose