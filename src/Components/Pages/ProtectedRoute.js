import React from 'react'
import { Navigate } from 'react-router-dom'

// function ProtectedRoute({role, children}) {
//     const storedRole = localStorage.getItem('role');

//     if (storedRole !== role){
//         return <Navigate to="/login" />
//     }
//   return children
// }

// export default ProtectedRoute
function ProtectedRoute({ allowedRoles, children }) {
  const storedRole = localStorage.getItem('role');

  if (!allowedRoles.includes(storedRole)) {
    return <Navigate to="/login" />;
  }

  return children;
}export default ProtectedRoute;