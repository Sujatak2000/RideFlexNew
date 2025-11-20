import React, { useEffect, useState } from 'react';
import '../Style/ViewBranch_user.css';

function ViewBranch() {
  const [branches, setBranches] = useState([]);

  // 👇 Dummy data (Backend se fetch karne ke jagah)
  useEffect(() => {
    const dummyBranches = [
      {
        id: 1,
        name: 'Pune Branch',
        location: 'Pune, Maharashtra',
        contact: '9876543210',
        email: 'pune@rentalcar.com',
        openingHours: '9AM - 9PM'
      },
      {
        id: 2,
        name: 'Mumbai Branch',
        location: 'Mumbai, Maharashtra',
        contact: '9988776655',
        email: 'mumbai@rentalcar.com',
        openingHours: '8AM - 10PM'
      },
      {
        id: 3,
        name: 'Delhi Branch',
        location: 'Delhi',
        contact: '9988776622',
        email: 'delhi@rentalcar.com',
        openingHours: '8AM - 10PM'
      },
            {
        id: 4,
        name: 'Udaipur Branch',
        location: 'Udaipur, Rajshthan',
        contact: '9988776611',
        email: 'udaipur@rentalcar.com',
        openingHours: '8AM - 10PM'
      },
      // More branches
    ];

    setBranches(dummyBranches);

    // ✅ If fetching from backend, use below:
    // fetch('/api/getBranches')
    //   .then(res => res.json())
    //   .then(data => setBranches(data))
    //   .catch(err => console.log(err));
  }, []);

  return (
    <div className="view-branch-container">
      <h2>View Branches user</h2>
      <table className="branch-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Branch Name</th>
            <th>Location</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Opening Hours</th>
          </tr>
        </thead>
        <tbody>
          {branches.length > 0 ? (
            branches.map((branch) => (
              <tr key={branch.id}>
                <td>{branch.id}</td>
                <td>{branch.name}</td>
                <td>{branch.location}</td>
                <td>{branch.contact}</td>
                <td>{branch.email}</td>
                <td>{branch.openingHours}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Branches Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewBranch;
