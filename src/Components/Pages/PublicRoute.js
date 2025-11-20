import React from 'react'
import { Navigate } from 'react-router-dom'

function PublicRoute({children}) {
    const role = localStorage.getItem("role");

    if (role === "admin") {
        return <Navigate to="/adminDashboard" />
    }
    else if (role === "user"){
        return <Navigate to="/userDashboard" />
    }

  return children
}

export default PublicRoute