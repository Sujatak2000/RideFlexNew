import Landing from './Components/Pages/Landing'
import AdminDashboard from './Components/AdminDashboard'
import StaffDashboard from './Components/StaffDashboard'
import UserDashboard from './Components/UserDashboard_Sidebar'
import PublicRoute from './Components/Pages/PublicRoute'
import ProtectedRoute from './Components/Pages/ProtectedRoute'
import AddBranch from './Components/Pages/AddBranch'
import ViewBranch from './Components/Pages/ViewBranch'
import AddCar from './Components/Pages/AddCar'
import ViewCar from './Components/Pages/ViewCar'
import Payment from './Components/Pages/Payment'
import Dashboard from './Components/Pages/Dashboard'
import Booking from './Components/Pages/Booking'
import AddBranch_user from './Components/Pages/AddBranch_user'
import ViewBranch_user from './Components/Pages/ViewBranch_user'
import AddCar_user from './Components/Pages/AddCar_user'
import ViewCar_user from './Components/Pages/ViewCar_user'
import Booking_user from './Components/Pages/Booking_user'
import Payment_user from './Components/Pages/Payment_user'
import AdminProfile from './Components/Pages/AdminProfile'
import StaffProfile from './Components/Pages/StaffProfile'
import UserProfile from './Components/Pages/UserProfile'
import PaymentForm from './Components/Pages/PaymentForm_user'
import PaymentUser from './Components/Pages/PaymentTable_user'
import Profile_user from './Components/Pages/Profile_user'
import BranchForm_staff from './Components/Pages/AddCar_staff'
import BranchTable_staff from './Components/Pages/ViewCar_staff'
import ProfileStaff_staff from './Components/Pages/ProfileStaff_staff'
import ProfileUser_staff from './Components/Pages/ProfileUser_staff'
import Booking_staff from './Components/Pages/Booking_staff'
import Payment_staff from './Components/Pages/Payment_staff'
import PaymentTable_user from './Components/Pages/PaymentTable_user'
import AddCar_staff from './Components/Pages/AddCar_staff'
import ViewCar_staff from './Components/Pages/ViewCar_staff'
import Profile_staff from './Components/Pages/Profile_staff'
import Dashboard_admin from './Components/Pages/Dashboard_admin'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Components/Landing/Log_in/Log'
import PaymentForm_user from './Components/Pages/PaymentForm_user'
import Booking_userDashboard from './Components/Pages/Booking_userDashboard'
import MyBooking_user from './Components/Pages/MyBooking_user'
import Dashboard_user from './Components/Pages/Dashboard_user'
import ForgotPassword from './Components/Landing/ForgotPassword';




export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ---- PUBLIC LANDING ---- */}
        <Route path="/*" element={<PublicRoute><Landing /></PublicRoute>} />

        {/* admin layout */}
        <Route path="/adminDashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>}>
       
          <Route index element={<Dashboard_admin />} />


          {/* branch */}
          <Route path="branch">
            <Route path="add" element={<AddBranch />} />
            <Route path="view" element={<ViewBranch />} />
          </Route>

          {/* car */}
          <Route path="car">
            <Route path="add" element={<AddCar />} />
            <Route path="view" element={<ViewCar />} />
          </Route>

          {/* profile */}
          <Route path="profile">
            <Route path="admin" element={<AdminProfile />} />
            <Route path="staff" element={<StaffProfile />} />
            <Route path="user" element={<UserProfile />} />
          </Route>

          {/* simple pages */}
          <Route path="booking" element={<Booking />} />
          <Route path="payment" element={<Payment />} />
        </Route>

         {/* staff layout */}
        <Route path="/staffDashboard" element={<ProtectedRoute allowedRoles={['staff']}><StaffDashboard /></ProtectedRoute>}>
       
          <Route index element={<Dashboard />} />


          {/* car */}
          <Route path="car">
               
            <Route path="add_staff" element={<AddCar />} />
            <Route path="view_staff" element={<ViewCar  />} />
          </Route>

          {/* profile */}
          <Route path="profile">
            {/* <Route path="admin" element={<AdminProfile />} /> */}
            <Route path="staff_staff" element={<Profile_staff />} />
            <Route path="user_staff" element={<ProfileUser_staff />} />
          </Route>

          {/* simple pages */}
          <Route path="booking_staff" element={<Booking />} />
          <Route path="payment_staff" element={<Payment />} />
        </Route>

        <Route path="/userDashboard" element={<ProtectedRoute allowedRoles={['customer',]}><UserDashboard /></ProtectedRoute>}>
      
          <Route index element={<Dashboard_user />} />


          {/* branch */}
          <Route path="branch">
            <Route path="add" element={<AddBranch_user />} />
            <Route path="view" element={<ViewBranch_user />} />
          </Route>

          {/* payment */}
          <Route path="payment">
            <Route path="form" element={<PaymentForm_user />} />
           <Route path="table" element={<PaymentTable_user />} />
          </Route>

            {/* Booking */}
          <Route path="booking">
            <Route path="my" element={<Booking />} />
            <Route path="available" element={<Booking_user />} />
          </Route>

          {/* simple pages */}
          <Route path="profile" element={<Profile_user />} />
        </Route>
      </Routes>
    </BrowserRouter>

  );
}
