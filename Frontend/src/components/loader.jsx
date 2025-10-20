import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ fullScreen = false }) => {
  const containerClass = fullScreen 
    ? "fixed inset-0 flex items-center justify-center z-50" 
    : "flex items-center justify-center p-8";

  return (
    <div className={containerClass}>
      <div className="relative">
        <motion.div
          className="w-16 h-16 border-4 border-transparent border-t-accent-1 border-r-accent-2 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 w-12 h-12 border-4 border-transparent border-b-accent-2 border-l-accent-1 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </div>
  );
};

export default Loader;