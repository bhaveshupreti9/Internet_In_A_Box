import React from 'react';
import { Link } from 'react-router-dom';
import { FiGlobe } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-primary/50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-6">
          <FiGlobe className="w-7 h-7 text-accent" />
          <span className="font-bold text-lg text-text-main">Internet-in-a-Box</span>
        </Link>
        <div className="flex justify-center space-x-6 mb-8 text-text-light">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <Link to="/explore" className="hover:text-accent transition-colors">Explore</Link>
          <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
        </div>
        <p className="text-text-light">
          &copy; {new Date().getFullYear()} Internet-in-a-Box. Empowering access to knowledge in any environment.
        </p>
      </div>
    </footer>
  );
};

export default Footer;