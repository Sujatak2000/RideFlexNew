// import React from 'react';
// import { Card, Table } from 'antd';
// import '../Style/ViewCar_staff.css';

// function ViewCar_staff() {
//   const columns = [
//     { title: 'Car Name', dataIndex: 'name', key: 'name' },
//     { title: 'Model', dataIndex: 'model', key: 'model' },
//     { title: 'Car Number', dataIndex: 'number', key: 'number' },
//     { title: 'Capacity', dataIndex: 'capacity', key: 'capacity' },
//     { title: 'Rent Per Day (₹)', dataIndex: 'rentPerDay', key: 'rentPerDay' },
//   ];

//   const data = [
//     {
//       key: '1',
//       name: 'Swift Dzire',
//       model: '2020',
//       number: 'MH12AB1234',
//       capacity: '4',
//       rentPerDay: '2500',
//     },
//     {
//       key: '2',
//       name: 'Hyundai Creta',
//       model: '2021',
//       number: 'MH14XY9876',
//       capacity: '5',
//       rentPerDay: '3200',
//     },
//     {
//       key: '3',
//       name: 'Toyota Innova',
//       model: '2019',
//       number: 'MH01CD4567',
//       capacity: '7',
//       rentPerDay: '4500',
//     },
//   ];

//   return (
//     <div className="view-car-wrapper">
//       <Card className="view-car-card" title="View Cars">
//         <Table
//           columns={columns}
//           dataSource={data}
//           pagination={{ pageSize: 5 }}
//           bordered
//           rowClassName="custom-row"
//         />
//       </Card>
//     </div>
//   );
// }

// export default ViewCar_staff;





import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/ViewBranch.css'; // reuse your table CSS

function ViewCars_staff() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/carss/');
        setCars(res.data);
      } catch (error) {
        console.error('Error fetching cars:', error);
      }
    };
    fetchCars();
  }, []);

//   useEffect(() => {
//   axios.get("http://127.0.0.1:8000/api/cars/")  // ✅ Update this if needed
//     .then((res) => {
//       setCars(res.data); // or setAvailableCars(res.data)
//     })
//     .catch((err) => console.error(err));
// }, []);


  return (
    <div className="view-branch-container">
      <h2>Available Cars</h2>
      <table className="branch-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Branch ID</th>
            <th>Car Number</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Seating Capacity</th>
            <th>Rent Per Day</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          {cars.length > 0 ? (
            cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.branch}</td>
                <td>{car.car_number}</td>
                <td>{car.brand}</td>
                <td>{car.model}</td>
                <td>{car.seating_capacity}</td>
                <td>{car.rent_per_day}</td>
                <td>{car.is_available ? 'Yes' : 'No'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No Cars Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewCars_staff;

