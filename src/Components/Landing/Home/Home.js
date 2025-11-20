import React from 'react'
import img1 from './Car1.jpg'
import img2 from './Bike3.jpg'
import img3 from './Car2.jpg'
import img4 from './Card9.jpg'
import img5 from './Card10.jpg'
import img6 from './Card6.jpg'
import img7 from './Card8.jpg'
import img8 from './Card11.jpg'
import img9 from './card3.jpg'
import { BsFillFuelPumpDieselFill } from "react-icons/bs";
import { FaFlagCheckered } from "react-icons/fa";
import { Card, Carousel } from 'antd'
import './Home.css'
import { useNavigate } from "react-router-dom";
import { FcAutomatic } from 'react-icons/fc'

function Home() {
  const navigate = useNavigate();
  const handleClick = (i) => {
    console.log(i)
    navigate("/About", { state: i });
  };

  const cardetails = [
    { id: 1, fuel: 'Petrol', clutch: 'Manual', Model: 'Mahendra', Fuel_Capacity: '300 Liters', Seater: '5 Person', Lounch_year: '2022', image: img4 },
    { id: 2, fuel: 'Diesel', clutch: 'Manual', Model: 'Thar', Fuel_Capacity: '500 Liters', Seater: '4 Person', Lounch_year: '2020', image: img5 },
    { id: 3, fuel: 'Petrol', clutch: 'Automatic', Model: 'BMW', Fuel_Capacity: '400 Liters', Seater: '6 Person', Lounch_year: '2015', image: img6 },
    { id: 4, fuel: 'Diesel', clutch: 'Manual', Model: 'Suzuki', Fuel_Capacity: '300 Liters', Seater: '10 Person', Lounch_year: '2024', image: img7 },
    { id: 5, fuel: 'Battery', clutch: 'Automatic', Model: 'Audi', Fuel_Capacity: '500 Liters', Seater: '5 Person', Lounch_year: '2017', image: img8 },
    { id: 6, fuel: 'Petrol', clutch: 'Manual', Model: 'Yamaha', Fuel_Capacity: '300 Liters', Seater: '9 Person', Lounch_year: '2025', image: img9 }
  ]

  return (
    <div>
      <div> <Carousel autoplay>


        <div className='div_class1'>
          <h1 className='h1'>RideFlex</h1>
          <h1 className='h2'>TRIP BEST</h1>
        </div>
        <div className='div_class2'>
          <h1 className='h3'>Book A CAR</h1>
          <h1 className='h4'>IN RELIABLE WAY TO TRAVEL!</h1>
        </div>
        {/* <div>
          <img className='main' src={img3}></img>
        </div> */}
      </Carousel>
      </div>

      <div className='div_class4'>
        <div className='h5'>
          <span >CHOOSE<span className='h6'> CAR</span></span>
          <div className='h7'>
          
            {cardetails.map(i => (
              <Card hoverable className='c1'>
                <img className='i1' src={i.image} style={{ border: '1px solid black' }}></img>
                <div className='Home_div' style={{ padding: '15px' }}><span>
                  <BsFillFuelPumpDieselFill /> {i.fuel}<span>&nbsp; &nbsp; &nbsp; &nbsp;⚡{i.clutch} </span><span>&nbsp; &nbsp; &nbsp; &nbsp;<FaFlagCheckered />
                    {i.Model}</span></span><br></br>
                  <span>💰{i.Fuel_Capacity}<span>&nbsp; &nbsp;  👤 {i.Seater}</span><span>&nbsp; &nbsp; &nbsp; &nbsp;⌚{i.Lounch_year}</span></span><br>
                  </br>
                </div>
                <button className='Home_button' onClick={() => handleClick(i)}>Know More</button>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>

  )
}

export default Home

