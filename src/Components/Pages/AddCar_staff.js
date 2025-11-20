// import React, { useState } from 'react';
// import { Card, Input, Button, Form } from 'antd';
// import '../Style/AddCar_staff.css';  // CSS hum custom karenge

// function AddCar_staff() {
//   const [car, setCar] = useState({
//     name: '',
//     model: '',
//     number: '',
//     capacity: '',
//     rentPerDay: '',
//     imageUrl: ''
//   });

//   const handleChange = (e) => {
//     setCar({ ...car, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     console.log('Car Added:', car);
//     alert('Car Added Successfully!');
//   };

//   return (
//     <div className="add-car-container">
//       <Card className="add-car-card" title="🚗 Add New Car">
//         <Form layout="vertical" onFinish={handleSubmit}>
//           <Form.Item label="Car Name">
//             <Input name="name" value={car.name} onChange={handleChange} placeholder="Enter Car Name" />
//           </Form.Item>
//           <Form.Item label="Model">
//             <Input name="model" value={car.model} onChange={handleChange} placeholder="Enter Model" />
//           </Form.Item>
//           <Form.Item label="Car Number">
//             <Input name="number" value={car.number} onChange={handleChange} placeholder="Enter Car Number" />
//           </Form.Item>
//           <Form.Item label="Capacity">
//             <Input name="capacity" value={car.capacity} onChange={handleChange} placeholder="Enter Capacity" />
//           </Form.Item>
//           <Form.Item label="Rent Per Day (₹)">
//             <Input name="rentPerDay" value={car.rentPerDay} onChange={handleChange} placeholder="Enter Rent Per Day" />
//           </Form.Item>
//           <Form.Item label="Image URL">
//             <Input name="imageUrl" value={car.imageUrl} onChange={handleChange} placeholder="Enter Image URL" />
//           </Form.Item>
//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="add-car-btn">
//               Add Car 🚘
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// }

// export default AddCar_staff;




// import React, { useState } from 'react';
// import { Card, Input, Button, Form } from 'antd';
// import '../Style/AddCar_staff';

// function AddCar_staff() {
//   const [car, setCar] = useState({
//     name: '',
//     model: '',
//     number: '',
//     capacity: '',
//     rentPerDay: '',
//     imageUrl: ''
//   });

//   const handleChange = (e) => {
//     setCar({ ...car, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     console.log('Car Added:', car);
//     alert('Car Added Successfully!');
//   };

//   return (
//     <div className="add-car-wrapper">
//       <Card className="add-car-compact" title="Add New Car">
//         <Form layout="vertical" onFinish={handleSubmit}>
//           <Form.Item label="Car Name">
//             <Input name="name" value={car.name} onChange={handleChange} placeholder="Car Name" />
//           </Form.Item>
//           <Form.Item label="Model">
//             <Input name="model" value={car.model} onChange={handleChange} placeholder="Model" />
//           </Form.Item>
//           <Form.Item label="Car Number">
//             <Input name="number" value={car.number} onChange={handleChange} placeholder="Car Number" />
//           </Form.Item>
//           <Form.Item label="Capacity">
//             <Input name="capacity" value={car.capacity} onChange={handleChange} placeholder="Capacity" />
//           </Form.Item>
//           <Form.Item label="Rent Per Day (₹)">
//             <Input name="rentPerDay" value={car.rentPerDay} onChange={handleChange} placeholder="Rent Per Day" />
//           </Form.Item>
//           <Form.Item label="Image URL">
//             <Input name="imageUrl" value={car.imageUrl} onChange={handleChange} placeholder="Image URL" />
//           </Form.Item>
//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="submit-btn">
//               Add Car
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// }

// export default AddCar_staff;



// import React, { useState } from 'react';
// import { Card, Input, Button, Form } from 'antd';
// import '../Style/AddCar_staff.css';

// function AddCar_staff() {
//   const [car, setCar] = useState({
//     name: '',
//     model: '',
//     number: '',
//     capacity: '',
//     rentPerDay: '',
//     imageUrl: ''
//   });

//   const handleChange = (e) => {
//     setCar({ ...car, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     console.log('Car Added:', car);
//     alert('Car Added Successfully!');
//   };

//   return (
//     <div className="add-car-wrapper">
//       <Card className="add-car-compact" title="Add New Car">
//         <Form layout="vertical" onFinish={handleSubmit}>
//           <Form.Item label="Car Name">
//             <Input name="name" value={car.name} onChange={handleChange} placeholder="Car Name" />
//           </Form.Item>
//           <Form.Item label="Model">
//             <Input name="model" value={car.model} onChange={handleChange} placeholder="Model" />
//           </Form.Item>
//           <Form.Item label="Car Number">
//             <Input name="number" value={car.number} onChange={handleChange} placeholder="Car Number" />
//           </Form.Item>
//           <Form.Item label="Capacity">
//             <Input name="capacity" value={car.capacity} onChange={handleChange} placeholder="Capacity" />
//           </Form.Item>
//           <Form.Item label="Rent Per Day (₹)">
//             <Input name="rentPerDay" value={car.rentPerDay} onChange={handleChange} placeholder="Rent Per Day" />
//           </Form.Item>
//           <Form.Item label="Image URL">
//             <Input name="imageUrl" value={car.imageUrl} onChange={handleChange} placeholder="Image URL" />
//           </Form.Item>
//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="submit-btn">
//               Add Car
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// }

// export default AddCar_staff;


// import React, { useState } from 'react';
// import { Card, Input, Button, Form } from 'antd';
// import '../Style/AddCar_staff.css';

// function AddCar_staff() {
//   const [car, setCar] = useState({
//     name: '',
//     model: '',
//     number: '',
//     capacity: '',
//     rentPerDay: '',
//     imageUrl: ''
//   });

//   const handleChange = (e) => {
//     setCar({ ...car, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     console.log('Car Added:', car);
//     alert('Car Added Successfully!');
//   };

//   return (
//     <div className="add-car-wrapper">
//       <Card className="add-car-card" title="Add New Car">
//         <Form layout="vertical" onFinish={handleSubmit}>
//           <Form.Item label="Car Name" required>
//             <Input
//               name="name"
//               value={car.name}
//               onChange={handleChange}
//               placeholder="Enter Car Name"
//             />
//           </Form.Item>
//           <Form.Item label="Model" required>
//             <Input
//               name="model"
//               value={car.model}
//               onChange={handleChange}
//               placeholder="Enter Model"
//             />
//           </Form.Item>
//           <Form.Item label="Car Number" required>
//             <Input
//               name="number"
//               value={car.number}
//               onChange={handleChange}
//               placeholder="Enter Car Number"
//             />
//           </Form.Item>
//           <Form.Item label="Capacity" required>
//             <Input
//               name="capacity"
//               value={car.capacity}
//               onChange={handleChange}
//               placeholder="Enter Capacity"
//             />
//           </Form.Item>
//           <Form.Item label="Rent Per Day (₹)" required>
//             <Input
//               name="rentPerDay"
//               value={car.rentPerDay}
//               onChange={handleChange}
//               placeholder="Enter Rent Per Day"
//             />
//           </Form.Item>
//           <Form.Item label="Image URL">
//             <Input
//               name="imageUrl"
//               value={car.imageUrl}
//               onChange={handleChange}
//               placeholder="Enter Image URL"
//             />
//           </Form.Item>
//           <Form.Item>
//             <Button type="primary" htmlType="submit" className="submit-btn">
//               Add Car
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// }

// export default AddCar_staff;



import React, { useState } from 'react';
import axios from 'axios';
import '../Style/AddCar_staff.css'; // your CSS file

function AddCar_staff() {
  const [carData, setCarData] = useState({
    branch: '',
    car_number: '',
    brand: '',
    model: '',
    seating_capacity: '',
    rent_per_day: '',
    is_available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCarData({
      ...carData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/carss/', carData);
      alert('Car added successfully!');
      setCarData({
        branch: '',
        car_number: '',
        brand: '',
        model: '',
        seating_capacity: '',
        rent_per_day: '',
        is_available: true,
      });
    } catch (error) {
      console.error('Error adding car:', error);
      alert('Failed to add car');
    }
  };

  return (
    <div className="add-car-container">
      <h2>Add Car</h2>
      <form onSubmit={handleSubmit} className="car-form">
        <div className="form-group">
          <label>Branch ID:</label>
          <input
            type="number"
            name="branch"
            value={carData.branch}
            onChange={handleChange}
            placeholder="Enter Branch ID"
            required
          />
        </div>

        <div className="form-group">
          <label>Car Number:</label>
          <input
            type="text"
            name="car_number"
            value={carData.car_number}
            onChange={handleChange}
            placeholder="Enter Car Number"
            required
          />
        </div>

        <div className="form-group">
          <label>Brand:</label>
          <input
            type="text"
            name="brand"
            value={carData.brand}
            onChange={handleChange}
            placeholder="Enter Brand"
            required
          />
        </div>

        <div className="form-group">
          <label>Model:</label>
          <input
            type="text"
            name="model"
            value={carData.model}
            onChange={handleChange}
            placeholder="Enter Model"
            required
          />
        </div>

        <div className="form-group">
          <label>Seating Capacity:</label>
          <input
            type="number"
            name="seating_capacity"
            value={carData.seating_capacity}
            onChange={handleChange}
            placeholder="Enter Seating Capacity"
            required
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Rent Per Day:</label>
          <input
            type="number"
            step="0.01"
            name="rent_per_day"
            value={carData.rent_per_day}
            onChange={handleChange}
            placeholder="Enter Rent Per Day"
            required
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="is_available"
              checked={carData.is_available}
              onChange={handleChange}
            />
            Available
          </label>
        </div>

        <button type="submit" className="submit-btn">
          Add Car
        </button>
      </form>
    </div>
  );
}

export default AddCar_staff;

