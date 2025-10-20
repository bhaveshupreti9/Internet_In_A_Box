import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './context/authContext';
import { ThemeProvider } from './context/ThemeContext';

// Components
import Navbar from './components/navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Pages
import HomePage from './pages/home';
import ExplorePage from './pages/explore';
import CategoryPage from './pages/CategoryPage';
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import SavedPage from './pages/saved';
import ContactPage from './pages/contact';
import AboutPage from './pages/AboutPage';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const particlesOptions = {
    background: {
      color: { value: "transparent" },
    },
    fpsLimit: 120,
    particles: {
      color: { value: ["#00F5FF", "#FF00F5"] },
      links: {
        color: "#00F5FF",
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: false,
        straight: false,
        outModes: { default: "bounce" },
      },
      number: {
        density: { enable: true, area: 800 },
        value: 80,
      },
      opacity: { value: 0.3 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <CustomCursor />
          <Toaster 
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(16, 20, 35, 0.9)',
                color: '#fff',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 255, 255, 0.3)',
                borderRadius: '10px',
              },
            }}
          />
          <Particles
            id="tsparticles"
            init={particlesInit}
            options={particlesOptions}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: -1,
            }}
          />
          <div className="liquid-blob" style={{ top: '20%', left: '-10%' }} />
          <div className="liquid-blob" style={{ bottom: '20%', right: '-10%', animationDelay: '10s' }} />
          
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col min-h-screen relative z-10"
            >
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/explore" element={<ExplorePage />} />
                  <Route path="/explore/category/:categoryName" element={<CategoryPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route element={<ProtectedRoute />}>
                    <Route path="/saved" element={<SavedPage />} />
                  </Route>
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </main>
              <Footer />
            </motion.div>
          </AnimatePresence>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;