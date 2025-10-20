import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiSearch, FiBookOpen, FiLifeBuoy, FiAlertTriangle, FiCpu, FiArrowRight } from 'react-icons/fi';
import Tilt from 'react-parallax-tilt';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import TypedText from '../components/TypedText'; // <-- NEW IMPORT

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [statsRef, statsInView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const categories = [
    { icon: <FiLifeBuoy />, title: "First Aid", desc: "Emergency medical care", color: "from-red-500 to-pink-500", to: "/explore/category/First Aid" },
    { icon: <FiBookOpen />, title: "Survival", desc: "Essential survival skills", color: "from-blue-500 to-cyan-500", to: "/explore/category/Survival" },
    { icon: <FiAlertTriangle />, title: "Disasters", desc: "Natural disaster prep", color: "from-yellow-500 to-orange-500", to: "/explore/category/Natural Disasters" },
    { icon: <FiCpu />, title: "Technical", desc: "Repairs & maintenance", color: "from-purple-500 to-indigo-500", to: "/explore/category/Technical Skills" },
  ];

  const stats = [
    { value: 10000, label: "Articles", suffix: "+" },
    { value: 50, label: "Categories", suffix: "+" },
    { value: 100, label: "Contributors", suffix: "+" },
    { value: 24, label: "Availability", suffix: "/7" },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-4"
        style={{ opacity }}
      >
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y1 }}
        >
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        </motion.div>

        <motion.div 
          className="relative z-10 max-w-5xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="glitch neon-text" data-text="Internet">Internet</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
              in a Box
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-12 text-2xl md:text-3xl text-text-light h-12"
          >
            {/* UPDATED USAGE */}
            <TypedText
              strings={[
                'Access knowledge offline',
                'Emergency information hub',
                'Survival guides at your fingertips',
                'Your digital lifeline',
              ]}
              className="text-2xl md:text-3xl text-text-light"
            />
          </motion.div>

          <motion.form 
            onSubmit={handleSearch}
            className="relative max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="glass-card p-2">
              <div className="flex items-center">
                <FiSearch className="ml-6 text-2xl text-cyan-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for anything..."
                  className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg"
                />
                <button type="submit" className="holo-button mr-2">
                  Search
                </button>
              </div>
            </div>
          </motion.form>

          <motion.div
            className="mt-12 flex justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} className="text-center">
              <div className="text-3xl font-bold neon-text">Instant</div>
              <div className="text-text-light">Access</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="text-center">
              <div className="text-3xl font-bold neon-text">Offline</div>
              <div className="text-text-light">Ready</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="text-center">
              <div className="text-3xl font-bold neon-text">Always</div>
              <div className="text-text-light">Available</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      <section ref={statsRef} className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="glass-card p-6">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                    {statsInView && (
                      <CountUp
                        start={0}
                        end={stat.value}
                        duration={2}
                        suffix={stat.suffix}
                      />
                    )}
                  </div>
                  <div className="text-text-light mt-2">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                Explore Categories
              </span>
            </h2>
            <p className="text-xl text-text-light">Discover essential knowledge across domains</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Tilt className="h-full" options={{ max: 25, scale: 1.05 }}>
                  <Link to={category.to}>
                    <div className="glass-card p-8 h-full group hover:shadow-2xl transition-all duration-300">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <span className="text-white text-3xl">{category.icon}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-600 transition-all">
                        {category.title}
                      </h3>
                      <p className="text-text-light mb-4">{category.desc}</p>
                      <div className="flex items-center text-cyan-400 group-hover:translate-x-2 transition-transform">
                        <span className="mr-2">Explore</span>
                        <FiArrowRight />
                      </div>
                    </div>
                  </Link>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;