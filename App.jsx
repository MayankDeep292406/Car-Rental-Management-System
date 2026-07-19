import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

// {--------------------------------------components-----------------------------------------}
import AdminLogin from "./Components/Admin/AdminLogin";
import Dashboard from "./Components/Admin/Dashboard";
import ManageVehicles from "./Components/Admin/ManageVehicles";
import PostVehicle from "./Components/Admin/PostVehicle";
import Sidebar from "./Components/Admin/Sidebar";
import AccountDropdown from "./Components/Admin/AccountDropdown";
import Navbar from "./Components/Admin/Navbar";

// {----------------------------------pages-----------------------------------------}
import CarDetails from "./pages/CarDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import BookingForm from "./pages/BookingForm";
import CarList from "./pages/CarList";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQsPage from "./pages/FAQSPage";
import BrowseCar from "./pages/BrowseCars";
import PaymentPage from "./pages/PaymentPage";
import PaymentResult from "./pages/PaymentResult";
import MyOrder from "./pages/MyOrder";
import CarsData from "./Data/CarsData"; 
import VerifyOTP from "./pages/VerifyOTP";


 function App() {
  return (
  <BrowserRouter>
  <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car/:id" element={<CarDetails />} />  
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password/:token" element={<ForgotPassword />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/vehicles" element={<ManageVehicles />} />
        <Route path="/admin/post-vehicle" element={<PostVehicle />} />
        <Route path="/admin/sidebar" element={<Sidebar />} />
        <Route path="/admin/navbar" element={<Navbar />} />
        <Route path="/admin/account-dropdown" element={<AccountDropdown />} />
        <Route path="/booking" element={<BookingForm />} />
        <Route path="/carList" element={<CarList />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/BrowseCars" element={<BrowseCar />} />
        <Route path="/paymentPage" element={<PaymentPage />} />
        <Route path="/paymentResult" element={<PaymentResult />} />
        <Route path="/my-orders" element={<MyOrder />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/CarsData" element={<CarsData />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;