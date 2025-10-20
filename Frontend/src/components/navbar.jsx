import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import ThemeToggle from './ThemeToggle';
import { FiGlobe, FiLogIn, FiLogOut, FiUserPlus, FiBookmark, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="bg-primary/80 dark:bg-dark-primary/80 backdrop-blur-lg sticky top-0 z-50 shadow-sm border-b border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <Link to="/" className="flex items-center gap-2 text-text-main dark:text-dark-text-main hover:text-accent dark:hover:text-dark-accent transition-colors">
            <FiGlobe className="w-8 h-8 text-accent dark:text-dark-accent" />
            <span className="font-bold text-xl">Internet-in-a-Box</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={({ isActive }) => `font-semibold text-lg transition-colors ${isActive ? 'text-accent dark:text-dark-accent' : 'text-text-light dark:text-dark-text-light hover:text-text-main dark:hover:text-dark-text-main'}`}>Home</NavLink>
            
            {/* --- THIS IS THE RENAMED LINK --- */}
            <NavLink to="/explore" className={({ isActive }) => `font-semibold text-lg transition-colors ${isActive ? 'text-accent dark:text-dark-accent' : 'text-text-light dark:text-dark-text-light hover:text-text-main dark:hover:text-dark-text-main'}`}>Explore</NavLink>
            
            <NavLink to="/about" className={({ isActive }) => `font-semibold text-lg transition-colors ${isActive ? 'text-accent dark:text-dark-accent' : 'text-text-light dark:text-dark-text-light hover:text-text-main dark:hover:text-dark-text-main'}`}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `font-semibold text-lg transition-colors ${isActive ? 'text-accent dark:text-dark-accent' : 'text-text-light dark:text-dark-text-light hover:text-text-main dark:hover:text-dark-text-main'}`}>Contact Us</NavLink>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            {isAuthenticated && user ? (
              <>
                <NavLink to="/saved" className="flex items-center gap-2 font-semibold text-text-light dark:text-dark-text-light hover:text-accent dark:hover:text-dark-accent transition-colors" title="Saved Articles">
                  <FiBookmark />
                </NavLink>
                <div className="flex items-center gap-3 bg-background dark:bg-dark-background px-4 py-2 rounded-full">
                   <FiUser className="text-text-light dark:text-dark-text-light"/>
                   <span className="font-semibold text-text-main dark:text-dark-text-main">Hi, {user.name.split(' ')[0]}!</span>
                </div>
                <button onClick={logout} className="p-3 bg-gray-200 dark:bg-dark-primary rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors" title="Logout">
                  <FiLogOut className="text-text-main dark:text-dark-text-main" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="font-semibold text-text-light dark:text-dark-text-light hover:text-accent dark:hover:text-dark-accent transition-colors">Login</Link>
                <Link to="/register" className="bg-accent dark:bg-dark-accent text-white font-bold py-3 px-6 rounded-full hover:bg-accent-hover dark:hover:bg-dark-accent-hover transition-all">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;