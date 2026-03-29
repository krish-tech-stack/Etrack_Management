import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Menu, X, MonitorCheck, LogOut } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

const StudentHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-charcoal/80 backdrop-blur-md py-3 shadow-neon" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <MonitorCheck className="w-8 h-8 text-neon-green mr-2" />
            <span className="font-orbitron font-bold text-xl text-white">
             Aditya  <span className="text-neon-green">University</span>
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            <HashLink smooth to="/student#" className="text-white">Home</HashLink>
            <HashLink smooth to="/student#about" className="text-white">About</HashLink>
            <HashLink smooth to="/student#devices" className="text-white">Devices</HashLink>
            <NavLink to="/student/reports" className="text-white">My Reports</NavLink>
            <NavLink to="/student/raise" className="text-white">Raise Complaint</NavLink>
            <HashLink smooth to="/student#support" className="text-white">Support</HashLink>

            {user ? (
              <motion.button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 rounded-full bg-cool-blue/20 border border-cool-blue/50 text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                {user.name || "Logout"}
              </motion.button>
            ) : (
              <span className="text-white/80 text-sm">Guest</span>
            )}
          </nav>

          <motion.button className="md:hidden text-white" onClick={toggleMenu} whileTap={{ scale: 0.9 }}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="md:hidden bg-charcoal/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              <NavLink to="/student" className="text-white py-2" onClick={toggleMenu}>Home</NavLink>
              <NavLink to="/student/reports" className="text-white py-2" onClick={toggleMenu}>My Reports</NavLink>
              <NavLink to="/student/raise" className="text-white py-2" onClick={toggleMenu}>Raise Complaint</NavLink>
              {user ? (
                <motion.button
                  onClick={() => { handleLogout(); toggleMenu(); }}
                  className="flex items-center py-2 text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </motion.button>
              ) : (
                <span className="text-white/80 py-2">Guest</span>
              )}
            </nav>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default StudentHeader;

