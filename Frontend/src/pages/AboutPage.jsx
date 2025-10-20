import React from 'react';
import { FiGlobe, FiTarget, FiZap } from 'react-icons/fi';

const AboutPage = () => {
  return (
    <div className="bg-primary dark:bg-dark-primary py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <FiGlobe className="mx-auto h-16 w-16 text-accent dark:text-dark-accent" />
        <h1 className="mt-4 text-4xl font-extrabold text-text-main dark:text-dark-text-main sm:text-5xl">
          About Internet-in-a-Box
        </h1>
        <p className="mt-6 text-xl text-text-light dark:text-dark-text-light">
          An offline-first knowledge platform designed to provide critical information during emergencies and in areas with limited or no internet connectivity.
        </p>
      </div>

      <div className="mt-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <div className="text-center">
          <FiTarget className="mx-auto h-12 w-12 text-accent dark:text-dark-accent" />
          <h2 className="mt-4 text-2xl font-bold text-text-main dark:text-dark-text-main">Our Mission</h2>
          <p className="mt-2 text-base text-text-light dark:text-dark-text-light">
            To empower individuals and communities with access to life-saving and essential knowledge, regardless of their connection to the global web. We believe information is a critical resource.
          </p>
        </div>
        <div className="text-center">
          <FiZap className="mx-auto h-12 w-12 text-accent dark:text-dark-accent" />
          <h2 className="mt-4 text-2xl font-bold text-text-main dark:text-dark-text-main">How It Works</h2>
          <p className="mt-2 text-base text-text-light dark:text-dark-text-light">
            The system runs on a small, low-power device (like a Raspberry Pi) that creates its own Wi-Fi network. Users connect to this local network to access a pre-loaded database of articles, guides, and tools through a simple web interface.
          </p>
        </div>
        <div className="text-center">
            {/* You can add another section here */}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;