// import React from 'react'
// import './About.css'
// import { useLocation } from 'react-router-dom';
// import { ImLocation2 } from "react-icons/im";
// import { FaFlagCheckered } from "react-icons/fa";
// import { BsFillFuelPumpFill } from "react-icons/bs";
// import { MdAirlineSeatReclineExtra } from "react-icons/md";
// import { BsBagCheckFill } from "react-icons/bs";
// import { BsEvFrontFill } from "react-icons/bs";


// function About() {
//   const ModelLoc=useLocation()
//   console.log(ModelLoc)
//   console.log(ModelLoc.state)

//   console.log(ModelLoc.state.Fuel_Capacity)

//   const a=ModelLoc.state
  
//   const car_details = [
//     {id: 1,Fuel: 'Petrol', Year: '2022',Model: 'Mahendra',Accesories: 'RC book',Location: 'Udaipur',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' },
//     {id: 5,Fuel: 'Petrol', Year: '2022',Model: 'Thar',Accesories: 'RC book',Location: 'Raipur',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' },
//     {id: 5,Fuel: 'Petrol', Year: '2022',Model: 'BMW',Accesories: 'RC book',Location: 'Udaipur',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' },
//     {id: 4,Fuel: 'Petrol', Year: '2005',Model: 'Suzuki',Accesories: 'RC book',Location: 'Bhilai',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' },
//     {id: 5,Fuel: 'Petrol', Year: '2022',Model: 'Audi',Accesories: 'RC book',Location: 'Udaipur',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' },
//     {id: 6,Fuel: 'Petrol', Year: '2022',Model: 'Yamaha',Accesories: 'RC book',Location: 'Jagdalp',Category: 'Sedan',Fuel: 'Diesel',Seating: '5 ',Boot: '209 l',Transmision: 'Manual' }
//   ]

//   const filterdata=car_details.filter(car=>car.Model==a.Model)
//   return (
   
//   <div className='about_main_div'>
    
//       {/* 🔙 BACK TO HOME BUTTON */}
//       <button 
//         className="back-btn"
//         onClick={() => navigate('/')}
//       >
//         ← Back to Home
//       </button>
//     <div>
//       {/* {a.Model} */}
//       {/* {a.Location} */}
      
//       <img src={a.image} alt="car" />
//       {/* {a.Lounch_year} */}
    
//     </div>

//     {filterdata.map((item, index) => (
//       <div key={index}>
//         <h1 className='about_information'>General Information About Car</h1><br></br>
//         <div className='about_spe_span'>
//         <p className='about_span1'>{item.Seating}Seater</p>
//         <p className='about_span1'>RideFlex Trip Best</p>
//         </div>
//         <h1 className='about_specification'>SPECIFICATIONS</h1><br></br>
//         <div className='about_spe_span'>
//         <span className='about_span1'><ImLocation2 /> Location: {item.Location}</span><span className='about_span'><FaFlagCheckered /> Category: {item.Category}</span><span className='about_span'><BsFillFuelPumpFill /> Fuel Type: {item.Fuel}</span><br></br>
//         <span className='about_span1'><MdAirlineSeatReclineExtra /> Seating Capacity: {item.Seating}</span><span className='about_span2'><BsBagCheckFill /> Bootspace(in l):{item.Boot} </span><span className='about_span2'><BsEvFrontFill /> Transmision:{item.Transmision} </span>
//         {/* {item.Accesories}
//         {item.Fuel} */}
//         </div>
  
//       </div>
//     ))}
//   </div>
// );


// }

// export default About










import React from 'react'
import './About.css'
import { useLocation, useNavigate } from 'react-router-dom';
import { ImLocation2 } from "react-icons/im";
import { FaFlagCheckered } from "react-icons/fa";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { MdAirlineSeatReclineExtra } from "react-icons/md";
import { BsBagCheckFill } from "react-icons/bs";
import { BsEvFrontFill } from "react-icons/bs";

function About() {

  const ModelLoc = useLocation();
  const navigate = useNavigate();
  const a = ModelLoc.state;

  const car_details = [
    {id: 1, Model: 'Mahendra', Location: 'Udaipur', Category: 'Sedan', Fuel: 'Diesel', Seating: '5', Boot: '209 l', Transmision: 'Manual'},
    {id: 2, Model: 'Thar', Location: 'Raipur', Category: 'SUV', Fuel: 'Diesel', Seating: '5', Boot: '209 l', Transmision: 'Manual'},
    {id: 3, Model: 'BMW', Location: 'Udaipur', Category: 'Sedan', Fuel: 'Diesel', Seating: '5', Boot: '209 l', Transmision: 'Automatic'},
    {id: 4, Model: 'Suzuki', Location: 'Bhilai', Category: 'Hatchback', Fuel: 'Petrol', Seating: '5', Boot: '209 l', Transmision: 'Manual'},
    {id: 5, Model: 'Audi', Location: 'Udaipur', Category: 'Sedan', Fuel: 'Diesel', Seating: '5', Boot: '209 l', Transmision: 'Automatic'},
    {id: 6, Model: 'Yamaha', Location: 'Jagdalpur', Category: 'Bike', Fuel: 'Petrol', Seating: '2', Boot: '—', Transmision: 'Manual'}
  ];

  const filterdata = car_details.filter(car => car.Model === a.Model);

  return (
    <div className='about_main_div'>

      {/* 🔙 BACK TO HOME BUTTON */}
      <button 
        className="back-btn"
        onClick={() => navigate('/')}
      >
        ← Back to Home
      </button>

      <div>
        <img src={a.image} alt="car" />
      </div>

      {filterdata.map((item, index) => (
        <div key={index}>
          <h1 className='about_information'>General Information About Car</h1>

          <div className='about_spe_span'>
            <p className='about_span1'>{item.Seating} Seater</p>
            <p className='about_span1'>RideFlex Trip Best</p>
          </div>

          <h1 className='about_specification'>SPECIFICATIONS</h1>

          <div className='about_spe_span'>
            <span className='about_span1'><ImLocation2 /> Location: {item.Location}</span>
            <span className='about_span'><FaFlagCheckered /> Category: {item.Category}</span>
            <span className='about_span'><BsFillFuelPumpFill /> Fuel Type: {item.Fuel}</span>

            <span className='about_span1'><MdAirlineSeatReclineExtra /> Seating: {item.Seating}</span>
            <span className='about_span2'><BsBagCheckFill /> Bootspace: {item.Boot}</span>
            <span className='about_span2'><BsEvFrontFill /> Transmission: {item.Transmision}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default About;
