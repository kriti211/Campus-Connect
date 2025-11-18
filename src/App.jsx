import React, { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UserList from "./pages/UserList";
import UserDetails from "./pages/UserDetails";
import Message from "./pages/Message";

export default function App() {
  const [user, setUser] = useState(null); // store logged-in user info
  const location = useLocation();

  // Hide navbar on home, login and register pages
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {/* Navbar will dynamically change options based on user login state */}
      {!hideNavbar && <Navbar user={user} setUser={setUser} />}


      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/message/:id" element={<Message />} />
        <Route path="/registered" element={<UserList />} />
         <Route path="/chat/:id" element={<Message />} />


      </Routes>
    </>
  );
}
