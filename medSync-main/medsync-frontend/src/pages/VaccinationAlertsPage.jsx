import React, { useState, useEffect } from 'react'; // ADD THESE IMPORT STATEMENTS
import VaccinationAlertList from '../components/VaccinationAlertList';
import userService from '../services/userService';
import { useNavigate } from 'react-router-dom';

const VaccinationAlertsPage = () => {
  // Hardcoded vaccination schedule data as per requirements
  const vaccinationSchedule = [
    { vaccine: 'Hepatitis B', time: 'At Birth' },
    { vaccine: 'BCG', time: 'At Birth' },
    { vaccine: 'OPV', time: 'At Birth' },
    { vaccine: 'DTP', time: '6 Weeks' },
    { vaccine: 'Hib', time: '6 Weeks' },
    { vaccine: 'Hepatitis B', time: '6 Weeks' },
    { vaccine: 'Rotavirus', time: '6 Weeks' },
    { vaccine: 'Pneumococcal', time: '6 Weeks' },
    { vaccine: 'DTP', time: '10 Weeks' },
    { vaccine: 'Hib', time: '10 Weeks' },
    { vaccine: 'Hepatitis B', time: '10 Weeks' },
    { vaccine: 'Rotavirus', time: '10 Weeks' },
    { vaccine: 'Pneumococcal', time: '10 Weeks' },
    { vaccine: 'DTP', time: '14 Weeks' },
    { vaccine: 'Hib', time: '14 Weeks' },
    { vaccine: 'Hepatitis B', time: '14 Weeks' },
    { vaccine: 'IPV', time: '14 Weeks' },
    { vaccine: 'Rotavirus', time: '14 Weeks' },
    { vaccine: 'Influenza', time: '6 Months' },
    { vaccine: 'Measles', time: '9 Months' },
    { vaccine: 'MMR', time: '9 Months' },
    { vaccine: 'Chickenpox', time: '12 Months' },
    { vaccine: 'Hepatitis A', time: '12 Months' },
    { vaccine: 'Booster DTP', time: '18 Months' },
    { vaccine: 'Booster Hib', time: '18 Months' },
    { vaccine: 'OPV', time: '18 Months' },
    { vaccine: 'Booster DTP', time: '5 Years' },
    { vaccine: 'Booster MMR', time: '5 Years' },
    { vaccine: 'Tdap', time: '10-12 Years' },
    { vaccine: 'HPV (for females)', time: '10-12 Years' },
    { vaccine: 'Flu Vaccine', time: '18+ Years' },
    { vaccine: 'COVID-19', time: '18+ Years' },
    { vaccine: 'Hepatitis B (if not taken)', time: '18+ Years' },
  ];
  
  const [userProfile, setUserProfile] = useState(null); // State to store user profile
  const [loadingProfile, setLoadingProfile] = useState(true); // Loading state for profile
  const [profileError, setProfileError] = useState(null);     // Error state for profile
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      setLoadingProfile(true);
      setProfileError(null);
      try {
        const profileData = await userService.getUserProfile();
        setUserProfile(profileData);
        setLoadingProfile(false);
      } catch (error) {
        console.error('Error fetching user profile in VaccinationAlertsPage:', error);
        if (error.response && error.response.status === 401) {
          setProfileError('You are not logged in. Please log in to view vaccination alerts.');
        } else {
          setProfileError(error.message || 'Failed to load user profile.');
        }
        setLoadingProfile(false);
      }
    };

    fetchUserProfile();
  }, []); // Fetch user profile on component mount


  if (loadingProfile) {
    return <p className="text-gray-600 dark:text-gray-400">Loading user profile...</p>; // Loading message for profile
  }

  if (profileError) {
    return <p className="text-red-500">Error loading user profile: {profileError}</p>; // Error message for profile
  }

  if (!userProfile) {
    return <p className="text-gray-600 dark:text-gray-400">Could not load user profile.</p>; // Fallback if profile is still null after loading (unlikely but possible)
  }

  if (!userProfile.dob) {
    return <p className="text-yellow-600 dark:text-yellow-400">Your date of birth is missing from your profile. Vaccination alerts require a valid date of birth.</p>;
  }

  // Debug: Log the value and type of dob
  console.log('userProfile.dob:', userProfile.dob, 'typeof:', typeof userProfile.dob);
  const userDOB = new Date(userProfile.dob);
  console.log('userDOB:', userDOB, 'isValid:', !isNaN(userDOB));

  return (
    <div className="container mx-auto px-2 sm:px-4 py-8 min-h-[80vh] flex flex-col items-center fade-in">
      <div className="w-full max-w-2xl mb-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 via-blue-500 to-purple-500 shadow-lg mb-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2l4-4" /><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-2 text-gray-900 dark:text-white tracking-tight font-urbanist">Vaccination Alerts</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-2 max-w-xl">Stay protected! Here are your personalized vaccination alerts based on your date of birth. Vaccines that are due now are highlighted for your attention.</p>
      </div>
      <div className="w-full max-w-4xl">
        <VaccinationAlertList schedule={vaccinationSchedule} userDOB={userDOB} />
      </div>
    </div>
  );
};

export default VaccinationAlertsPage;