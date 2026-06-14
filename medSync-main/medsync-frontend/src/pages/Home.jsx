import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCapsules, faCalendarCheck, faHospital, faUsers, faRobot, faSearch } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import FloatingMedicalIcons from '../components/FloatingMedicalIcons';

const Home = () => {
  const { theme } = useTheme();
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col">
      {/* Logo at the top for brand consistency */}
      <div className="flex justify-center pt-8 pb-8 sm:pt-10 sm:pb-10">
        <Link to="/home" aria-label="MedSync Home" className="flex items-center gap-2 sm:gap-3 group select-none">
          <span className="inline-flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-lg group-hover:scale-110 transition-transform">
            <FontAwesomeIcon icon={faCapsules} className="text-white text-2xl sm:text-3xl drop-shadow" />
          </span>
          <span className="text-xl sm:text-3xl font-extrabold font-poppins bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight drop-shadow group-hover:brightness-125 transition-all dark:from-green-300 dark:via-blue-400 dark:to-purple-400">
            MedSync
          </span>
        </Link>
      </div>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden flex flex-col items-center justify-center py-12 sm:py-20 md:py-24 lg:py-32"
      >
        <FloatingMedicalIcons />
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute -top-16 -left-16 w-48 h-48 sm:-top-32 sm:-left-32 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-400/30 via-purple-300/20 to-green-300/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 sm:-bottom-32 sm:-right-32 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-400/30 via-blue-300/20 to-green-300/20 rounded-full blur-3xl animate-pulse-slow" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-4 sm:pb-6 flex flex-col items-center">
          <span className="inline-flex items-center justify-center w-16 h-16 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-2xl mb-4 sm:mb-6 animate-fadeInDown">
            <FontAwesomeIcon icon={faCapsules} className="text-white text-4xl sm:text-6xl drop-shadow" />
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-800 dark:text-white mb-4 sm:mb-8 drop-shadow-lg text-center"
          >
            Welcome to MedSync
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-base sm:text-lg md:text-xl text-blue-700 dark:text-gray-200 mb-6 sm:mb-10 max-w-md sm:max-w-2xl mx-auto leading-relaxed text-center"
          >
            Your all-in-one platform for health and wellness. Manage medications, track calories, find hospitals, connect with community, and get AI-powered health assistance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <Link
              to="/medication-search"
              className="bg-white hover:bg-gray-50 text-blue-700 dark:text-white font-bold py-2 px-6 sm:py-4 sm:px-10 rounded-full text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-block border-2 border-transparent hover:border-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:border-blue-700"
            >
              Get Started - It's Free!
            </Link>
          </motion.div>
        </div>
      </motion.section>
      {/* Feature Highlights Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        className="bg-gray-50 dark:bg-gray-900 py-10 sm:py-16 md:py-20"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 sm:mb-16 text-center"
        >
          Explore MedSync Features
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-2xl sm:max-w-4xl lg:max-w-7xl mx-auto">
          {/* Medication Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faSearch} size="lg" className="text-indigo-600 dark:text-indigo-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Medication Search</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Search for generic alternatives to branded medicines and purchase them easily.</p>
            <Link to="/medication-search" className="inline-block text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
          {/* Medication Reminders Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faCapsules} size="lg" className="text-blue-600 dark:text-blue-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Medication Reminders</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Never miss a dose. Set personalized reminders for your medications.</p>
            <Link to="/medication-reminders" className="inline-block text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
          {/* Vaccination Alerts Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-green-200 dark:hover:border-green-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faCalendarCheck} size="lg" className="text-green-600 dark:text-green-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Vaccination Alerts</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Stay protected. Get timely alerts for upcoming vaccinations based on your DOB.</p>
            <Link to="/vaccination-alerts" className="inline-block text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
          {/* Hospital Locator Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-red-200 dark:hover:border-red-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faHospital} size="lg" className="text-red-600 dark:text-red-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Hospital Locator</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Find hospitals near you quickly. Locate nearby hospitals in case of emergencies.</p>
            <Link to="/hospital-locator" className="inline-block text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
          {/* Calorie Tracker Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-yellow-200 dark:hover:border-yellow-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faRobot} size="lg" className="text-yellow-600 dark:text-yellow-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Calorie Tracker</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Achieve your health goals. Track your daily calorie intake and monitor your weekly trends.</p>
            <Link to="/calorie-tracker" className="inline-block text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 dark:hover:text-yellow-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
          {/* Community Page Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, type: 'spring', stiffness: 80 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-700"
          >
            <div className="h-10 w-10 sm:h-16 sm:w-16 mx-auto mb-4 sm:mb-6 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center">
              <FontAwesomeIcon icon={faUsers} size="lg" className="text-purple-600 dark:text-purple-400 text-xl sm:text-2xl" />
            </div>
            <h3 className="text-base sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-4">Community Page</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">Connect and share. Join a community of users, share experiences, and support each other.</p>
            <Link to="/community" className="inline-block text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold transition-colors duration-200 text-sm sm:text-base">Learn More →</Link>
          </motion.div>
        </div>
      </motion.section>
      {/* Latest Community Posts Snippet Section */}
      <section className="py-8 sm:py-12 md:py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-2 sm:px-4">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-8 text-center">Latest from the Community</h2>
          <p className="text-gray-600 dark:text-gray-400 text-center italic text-sm sm:text-base">
            Community posts snippet will be displayed here in future updates. Stay tuned!
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
