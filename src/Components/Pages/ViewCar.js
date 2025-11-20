// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/ViewBranch.css'; // reuse your table CSS

// function ViewCars() {
//   const [cars, setCars] = useState([]);

//   // useEffect(() => {
//   //   const fetchCars = async () => {
//   //     try {
//   //       const res = await axios.get('http://127.0.0.1:8000/cars/');
//   //       setCars(res.data);
//   //     } catch (error) {
//   //       console.error('Error fetching cars:', error);
//   //     }
//   //   };
//   //   fetchCars();
//   // }, []);
//   useEffect(() => {
//   fetchCars();
// }, []);

// const fetchCars = async () => {
//   try {
//     // const res = await axios.get('http://localhost:8000/api/cars/available');
//     const res = await axios.get('http://127.0.0.1:8000/available-cars/');

//     setCars(res.data); // ← yahan check karo response me kya aa raha
//   } catch (err) {
//     console.error('Error fetching cars', err);
//   }
// };

// // const fetchCars = async () => {
// //   try {
// //     const response = await axios.get('http://localhost:8000/api/viewcars/');
// //     setCars(response.data);
// //   } catch (error) {
// //     console.error("Error fetching cars", error);
// //   }
// // };



//   return (
//     <div className="view-branch-container">
//       <h2>Available Cars</h2>
//       <table className="branch-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Branch ID</th>
//             <th>Car Number</th>
//             <th>Brand</th>
//             <th>Model</th>
//             <th>Seating Capacity</th>
//             <th>Rent Per Day</th>
//             <th>Available</th>
//           </tr>
//         </thead>
//         <tbody>
//           {cars.length > 0 ? (
//             cars.map((car) => (
//               <tr key={car.id}>
//                 <td>{car.id}</td>
//                 <td>{car.branch}</td>
//                 <td>{car.car_number}</td>
//                 <td>{car.brand}</td>
//                 <td>{car.model}</td>
//                 <td>{car.seating_capacity}</td>
//                 <td>{car.rent_per_day}</td>
//                 <td>{car.is_available ? 'Yes' : 'No'}</td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="8">No Cars Found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ViewCars;





// .......this is final..................CCC
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../Style/ViewBranch.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ViewCars() {
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    car_number: '',
    brand: '',
    model: '',
    seating_capacity: '',
    rent_per_day: '',
    is_available: true,
    branch: '',
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/available-cars/');
      setCars(res.data);
    } catch (err) {
      console.error('Error fetching cars', err);
    }
  };

  const handleEditClick = (car) => {
    setEditingCar(car.id);
    setFormData({
      car_number: car.car_number,
      brand: car.brand,
      model: car.model,
      seating_capacity: car.seating_capacity,
      rent_per_day: car.rent_per_day,
      is_available: car.is_available,
      branch: car.branch, // use ID for update
    });
  };

  const handleUpdate = async () => {
    try {
      const { image, branch_name, ...cleanData } = formData; // remove image & branch_name
      await axios.put(`http://127.0.0.1:8000/api/cars/${editingCar}/`, cleanData);
      toast.success('Car updated successfully');
      setEditingCar(null);
      fetchCars();
    } catch (error) {
      toast.error('Error updating car');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/cars/${id}/`);
      toast.success('Car deleted successfully');
      fetchCars();
    } catch (error) {
      toast.error('Error deleting car');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  return (
    <div className="view-branch-container">
      <h2>Available Cars</h2>
      <ToastContainer />
      <table className="branch-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Branch</th>
            <th>Car Number</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Seating Capacity</th>
            <th>Rent Per Day</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.length > 0 ? (
            cars.map((car) => (
              <tr key={car.id}>
                <td>{car.id}</td>
                <td>{car.branch_name}</td>
                <td>
                  {editingCar === car.id ? (
                    <input name="car_number" value={formData.car_number} onChange={handleInputChange} />
                  ) : (
                    car.car_number
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <input name="brand" value={formData.brand} onChange={handleInputChange} />
                  ) : (
                    car.brand
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <input name="model" value={formData.model} onChange={handleInputChange} />
                  ) : (
                    car.model
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <input
                      name="seating_capacity"
                      value={formData.seating_capacity}
                      onChange={handleInputChange}
                      type="number"
                    />
                  ) : (
                    car.seating_capacity
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <input
                      name="rent_per_day"
                      value={formData.rent_per_day}
                      onChange={handleInputChange}
                      type="number"
                    />
                  ) : (
                    car.rent_per_day
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <input
                      type="checkbox"
                      name="is_available"
                      checked={formData.is_available}
                      onChange={handleInputChange}
                    />
                  ) : (
                    car.is_available ? 'Yes' : 'No'
                  )}
                </td>
                <td>
                  {editingCar === car.id ? (
                    <>
                      <button onClick={handleUpdate}>Save</button>
                      <button onClick={() => setEditingCar(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEditClick(car)}>Edit</button>
                      <button onClick={() => handleDelete(car.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No Cars Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewCars;



// import React, { useState } from 'react';
// import axios from 'axios';

// const CarRow = ({ car, onUpdate }) => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     brand: car.brand,
//     model: car.model,
//     seatingCapacity: car.seatingCapacity,
//     rentPerDay: car.rentPerDay,
//     available: car.available,
//     image: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked, files } = e.target;
//     if (type === 'checkbox') {
//       setFormData({ ...formData, [name]: checked });
//     } else if (type === 'file') {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSave = async () => {
//     try {
//       const fd = new FormData();
//       fd.append('brand', formData.brand);
//       fd.append('model', formData.model);
//       fd.append('seatingCapacity', formData.seatingCapacity);
//       fd.append('rentPerDay', formData.rentPerDay);
//       fd.append('available', formData.available);
//       if (formData.image) {
//         fd.append('image', formData.image); // Add image only if selected
//       }

//       await axios.put(`/api/cars/${car.id}/`, fd, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });

//       setIsEditing(false);
//       onUpdate(); // Refresh table
//     } catch (error) {
//       console.error('Error updating car:', error);
//       alert('Error updating car');
//     }
//   };

//   return (
//     <tr>
//       <td>
//         {isEditing ? (
//           <input name="brand" value={formData.brand} onChange={handleChange} />
//         ) : (
//           car.brand
//         )}
//       </td>
//       <td>
//         {isEditing ? (
//           <input name="model" value={formData.model} onChange={handleChange} />
//         ) : (
//           car.model
//         )}
//       </td>
//       <td>
//         {isEditing ? (
//           <input name="seatingCapacity" value={formData.seatingCapacity} onChange={handleChange} />
//         ) : (
//           car.seatingCapacity
//         )}
//       </td>
//       <td>
//         {isEditing ? (
//           <input name="rentPerDay" value={formData.rentPerDay} onChange={handleChange} />
//         ) : (
//           car.rentPerDay
//         )}
//       </td>
//       <td>
//         {isEditing ? (
//           <input type="checkbox" name="available" checked={formData.available} onChange={handleChange} />
//         ) : (
//           car.available ? 'Yes' : 'No'
//         )}
//       </td>
//       <td>
//         {isEditing && (
//           <input type="file" name="image" accept="image/*" onChange={handleChange} />
//         )}
//       </td>
//       <td>
//         {isEditing ? (
//           <>
//             <button onClick={handleSave}>Save</button>
//             <button onClick={() => setIsEditing(false)}>Cancel</button>
//           </>
//         ) : (
//           <button onClick={() => setIsEditing(true)}>Edit</button>
//         )}
//       </td>
//     </tr>
//   );
// };

// export default CarRow;








// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../Style/ViewCar.css';
// import { toast } from 'react-toastify';

// const ViewCars = () => {
//   const [cars, setCars] = useState([]);
//   const [editingCar, setEditingCar] = useState(null);
//   const [formData, setFormData] = useState({
//     car_number: '',
//     brand: '',
//     model: '',
//     seating_capacity: '',
//     rent_per_day: '',
//     is_available: true,
//     image: null,
//   });

//   useEffect(() => {
//     fetchCars();
//   }, []);

//   const fetchCars = async () => {
//     try {
//       const response = await axios.get('http://127.0.0.1:8000/api/cars/');
//       setCars(response.data);
//     } catch (error) {
//       toast.error('Failed to fetch cars');
//     }
//   };

//   const handleEdit = (car) => {
//     setEditingCar(car.id);
//     setFormData({
//       car_number: car.car_number,
//       brand: car.brand,
//       model: car.model,
//       seating_capacity: car.seating_capacity,
//       rent_per_day: car.rent_per_day,
//       is_available: car.available,
//       image: null,
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value,
//     });
//   };

//   const handleImageChange = (e) => {
//     setFormData({
//       ...formData,
//       image: e.target.files[0],
//     });
//   };

//   const handleUpdate = async () => {
//     const updateData = new FormData();
//     updateData.append('car_number', formData.car_number);
//     updateData.append('brand', formData.brand);
//     updateData.append('model', formData.model);
//     updateData.append('seating_capacity', formData.seating_capacity);
//     updateData.append('rent_per_day', formData.rent_per_day);
//     updateData.append('available', formData.is_available);
//     if (formData.image) {
//       updateData.append('image', formData.image);
//     }

//     try {
//       await axios.put(
//         `http://127.0.0.1:8000/api/cars/${editingCar}/`,
//         updateData,
//         {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//         }
//       );
//       toast.success('Car updated successfully');
//       setEditingCar(null);
//       fetchCars();
//     } catch (error) {
//       toast.error('Error updating car');
//     }
//   };

//   return (
//     <div className="car-table-container">
//       <h2>View & Edit Cars</h2>
//       <table className="car-table">
//         <thead>
//           <tr>
//             <th>Car Number</th>
//             <th>Brand</th>
//             <th>Model</th>
//             <th>Seating Capacity</th>
//             <th>Rent/Day</th>
//             <th>Available</th>
//             <th>Image</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {cars.map((car) => (
//             <tr key={car.id}>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="text"
//                     name="car_number"
//                     value={formData.car_number}
//                     onChange={handleChange}
//                   />
//                 ) : (
//                   car.car_number
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="text"
//                     name="brand"
//                     value={formData.brand}
//                     onChange={handleChange}
//                   />
//                 ) : (
//                   car.brand
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="text"
//                     name="model"
//                     value={formData.model}
//                     onChange={handleChange}
//                   />
//                 ) : (
//                   car.model
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="number"
//                     name="seating_capacity"
//                     value={formData.seating_capacity}
//                     onChange={handleChange}
//                   />
//                 ) : (
//                   car.seating_capacity
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="number"
//                     name="rent_per_day"
//                     value={formData.rent_per_day}
//                     onChange={handleChange}
//                   />
//                 ) : (
//                   car.rent_per_day
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <input
//                     type="checkbox"
//                     name="is_available"
//                     checked={formData.is_available}
//                     onChange={handleChange}
//                   />
//                 ) : car.available ? (
//                   'Yes'
//                 ) : (
//                   'No'
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <>
//                     <input type="file" onChange={handleImageChange} />
//                     {car.image && (
//                       <img
//                         src={`http://127.0.0.1:8000${car.image}`}
//                         alt="car"
//                         width="60"
//                       />
//                     )}
//                   </>
//                 ) : car.image ? (
//                   <img
//                     src={`http://127.0.0.1:8000${car.image}`}
//                     alt="car"
//                     width="60"
//                   />
//                 ) : (
//                   'No Image'
//                 )}
//               </td>
//               <td>
//                 {editingCar === car.id ? (
//                   <button onClick={handleUpdate}>Save</button>
//                 ) : (
//                   <button onClick={() => handleEdit(car)}>Edit</button>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ViewCars;



