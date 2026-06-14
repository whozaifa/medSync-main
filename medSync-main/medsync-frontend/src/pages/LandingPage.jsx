import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPills, faBell, faHospital, faChartLine, faHeartbeat, faCapsules, faSearch } from '@fortawesome/free-solid-svg-icons';

const features = [
  {
    icon: faPills,
    title: 'Medication Reminders',
    desc: 'Never miss a dose with smart reminders and tracking.',
  },
  {
    icon: faBell,
    title: 'Vaccination Alerts',
    desc: 'Stay up to date with personalized vaccination notifications.',
  },
  {
    icon: faHospital,
    title: 'Hospital Locator',
    desc: 'Find nearby hospitals quickly, wherever you are.',
  },
  {
    icon: faChartLine,
    title: 'Calorie & Nutrition Tracker',
    desc: 'Log your meals and monitor your health trends easily.',
  },
  {
    icon: faHeartbeat,
    title: 'Community & Support',
    desc: 'Connect, share, and get support from others.',
  },
  {
    icon: faSearch,
    title: 'Medication Search',
    desc: 'Search for generic medicine options for branded medicines and make informed choices.',
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col">
      {/* Logo at the top for brand consistency */}
      <div className="flex justify-center pt-10">
        <Link to="/" aria-label="MedSync Home" className="flex items-center gap-3 group select-none">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-lg group-hover:scale-110 transition-transform">
            <FontAwesomeIcon icon={faCapsules} className="text-white text-3xl drop-shadow" />
          </span>
          <span className="text-3xl font-extrabold font-poppins bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight drop-shadow group-hover:brightness-125 transition-all dark:from-green-300 dark:via-blue-400 dark:to-purple-400">
            MedSync
          </span>
        </Link>
      </div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-24 pb-12"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7, type: 'spring', stiffness: 80 }}
          className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl shadow-xl mb-6"
        >
          <FontAwesomeIcon icon={faHeartbeat} className="text-white text-5xl animate-pulse" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4 drop-shadow-lg"
        >
          Welcome to MedSync
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-lg md:text-2xl text-gray-700 dark:text-gray-200 max-w-2xl mx-auto mb-8"
        >
          Your all-in-one health companion: manage medications, track nutrition, get reminders, and connect with your health community.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
        >
          <Link
            to="/signup"
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-2 px-6 sm:py-4 sm:px-10 rounded-2xl text-base sm:text-lg shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="bg-white/80 dark:bg-gray-900/80 border-2 border-blue-400 dark:border-blue-700 text-blue-600 dark:text-blue-300 font-bold py-4 px-10 rounded-2xl text-lg shadow-lg hover:bg-blue-50 dark:hover:bg-blue-800/40 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Log In
          </Link>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        className="max-w-5xl mx-auto px-4 pb-16"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-10"
        >
          Why MedSync?
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1, duration: 0.7, type: 'spring', stiffness: 80 }}
              className="bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-xl p-8 flex flex-col items-center text-center border border-gray-100 dark:border-gray-700 backdrop-blur"
            >
              <span className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl mb-4 shadow">
                <FontAwesomeIcon icon={feature.icon} className="text-white text-3xl" />
              </span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 text-base">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default LandingPage; 