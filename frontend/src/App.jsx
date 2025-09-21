import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthForm from "./components/AuthForm";
import Manager from "./components/Manager";

import "react-toastify/dist/ReactToastify.css";

function AppWrapper() {
  const [user, setUser] = useState(null);

  // Check localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("userInfo");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Logout function
  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    toast.success("Logged out successfully!", {
      autoClose: 3000,
      position: "top-right",
    });
  };

  return (
    <>
      <Navbar user={user} logout={logout} />
      <Routes>
        <Route path="/" element={<Manager user={user} />} />
        <Route path="/login" element={<AuthForm setUser={setUser} />} />
      </Routes>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
