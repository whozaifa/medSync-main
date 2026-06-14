import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHospital, faMapMarkerAlt, faPhone, faGlobe, faClock, faUserMd, faBed, faTimesCircle, faLocationArrow, faSortAmountDown } from '@fortawesome/free-solid-svg-icons';

const radiusOptions = [1, 5, 10, 15, 20, 30, 50, 70, 100, 150, 200, 400, 500];
const sortOptions = [
  { value: 'distance', label: 'Distance (Nearest First)' },
  { value: 'name', label: 'Name (A-Z)' },
];

const HospitalLocatorPage = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [loadingHospitals, setLoadingHospitals] = useState(false);
  const [hospitalsError, setHospitalsError] = useState(null);
  const [radiusKm, setRadiusKm] = useState(10);
  const [sortBy, setSortBy] = useState('distance');
  const [selectedHospital, setSelectedHospital] = useState(null);

  // Get user's current location on mount
  useEffect(() => {
    const getLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          position => {
            setUserLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
            setLocationError(null);
          },
          error => {
            setLocationError('Error getting location: ' + error.message);
            setUserLocation(null);
            console.error('Geolocation error:', error);
          }
        );
      } else {
        setLocationError('Geolocation is not supported by this browser.');
      }
    };
    getLocation();
  }, []);

  // Fetch hospitals from backend when userLocation or radius changes
  useEffect(() => {
    if (userLocation) {
      fetchNearbyHospitals();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation, radiusKm]);

  const fetchNearbyHospitals = async () => {
    setLoadingHospitals(true);
    setHospitalsError(null);
    try {
      const response = await api.get('/api/hospital-locator/nearby-hospitals', {
        params: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          radius: radiusKm,
        },
      });
      setHospitals(response.data);
      setLoadingHospitals(false);
    } catch (error) {
      console.error(
        'Error fetching nearby hospitals:',
        error.response ? error.response.data : error.message
      );
      setHospitalsError(
        error.response?.data?.message || 'Failed to load nearby hospitals.'
      );
      setHospitals([]);
      setLoadingHospitals(false);
    }
  };

  // Sort hospitals based on selected sort option
  const sortedHospitals = [...hospitals].sort((a, b) => {
    if (sortBy === 'distance') {
      return a.distance - b.distance;
    }
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-0">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-blue-500 to-green-400 py-12 mb-8 shadow-xl rounded-b-3xl flex flex-col items-center justify-center">
        <div className="flex items-center justify-center mb-4">
          <span className="inline-flex items-center justify-center w-20 h-20 bg-white/30 rounded-3xl shadow-lg">
            <FontAwesomeIcon icon={faHospital} className="text-white text-4xl drop-shadow-lg" />
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-2 drop-shadow-lg text-center">Hospital Locator</h2>
        <p className="text-lg text-white/90 max-w-2xl mx-auto text-center font-medium drop-shadow">Find nearby hospitals based on your current location.</p>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Location Error */}
        {locationError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex items-center justify-center" role="alert">
            <FontAwesomeIcon icon={faTimesCircle} className="mr-2 text-xl" />
            <span><strong className="font-bold">Location Error!</strong> {locationError}</span>
          </div>
        )}

        {userLocation && (
          <>
            {/* Controls Card */}
            <div className="max-w-3xl mx-auto mb-8 p-6 bg-white/80 dark:bg-gray-800/80 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 backdrop-blur flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-2 w-full md:w-auto">
                <FontAwesomeIcon icon={faLocationArrow} className="text-blue-500 text-lg" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">Lat: {userLocation.latitude.toFixed(4)}, Lng: {userLocation.longitude.toFixed(4)}</span>
              </div>
              <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
                <label htmlFor="radiusSelect" className="block text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-green-500" />
                  <span>Radius:</span>
                </label>
                <select
                  id="radiusSelect"
                  value={radiusKm}
                  onChange={(e) => setRadiusKm(Number(e.target.value))}
                  className="rounded-full px-4 py-2 border-2 border-green-300 dark:border-green-700 bg-white dark:bg-gray-700 text-gray-700 dark:text-white focus:ring-2 focus:ring-green-400 focus:outline-none shadow"
                >
                  {radiusOptions.map((option) => (
                    <option key={option} value={option}>{option} km</option>
                  ))}
                </select>
                <label htmlFor="sortSelect" className="block text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2">
                  <FontAwesomeIcon icon={faSortAmountDown} className="text-purple-500" />
                  <span>Sort:</span>
                </label>
                <select
                  id="sortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full px-4 py-2 border-2 border-purple-300 dark:border-purple-700 bg-white dark:bg-gray-700 text-gray-700 dark:text-white focus:ring-2 focus:ring-purple-400 focus:outline-none shadow"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Hospital List */}
            <div className="mt-8">
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faHospital} className="text-blue-500" /> Nearby Hospitals
              </h4>
              {loadingHospitals && (
                <div className="flex flex-col items-center justify-center py-12">
                  <svg className="animate-spin h-10 w-10 text-blue-500 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                  <span className="text-gray-600 dark:text-gray-400 italic">Loading nearby hospitals...</span>
                </div>
              )}
              {hospitalsError && <p className="text-red-500 text-center">{hospitalsError}</p>}
              {!loadingHospitals && !hospitalsError && sortedHospitals.length > 0 ? (
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sortedHospitals.map((hospital) => (
                    <li
                      key={hospital.id}
                      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 cursor-pointer hover:scale-105 hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700 flex flex-col gap-2 relative"
                      onClick={() => setSelectedHospital(hospital)}
                      tabIndex={0}
                      aria-label={`View details for ${hospital.name}`}
                    >
                      <div className="flex items-center gap-2 mb-2 relative">
                        <FontAwesomeIcon icon={faHospital} className="text-blue-400 text-2xl flex-shrink-0" />
                        <span className="font-semibold text-base sm:text-lg text-gray-900 dark:text-white flex-1 truncate min-w-0">{hospital.name}</span>
                        <span className="ml-2 sm:ml-0 bg-gradient-to-r from-blue-500 to-green-400 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 rounded-full shadow max-w-[80px] sm:max-w-xs truncate text-center whitespace-nowrap static sm:absolute sm:top-4 sm:right-4">{Number(hospital.distance).toFixed(2)} km</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="text-green-500" />
                        <span>{hospital.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <FontAwesomeIcon icon={faPhone} className="text-blue-500" />
                        <span>{hospital.phone || 'N/A'}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                !loadingHospitals &&
                !hospitalsError && (
                  <div className="flex flex-col items-center justify-center py-12">
                    <svg className="h-16 w-16 text-gray-300 dark:text-gray-700 mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2a4 4 0 014-4h2a4 4 0 014 4v2M7 7a4 4 0 018 0v4a4 4 0 01-8 0V7z" /></svg>
                    <span className="text-gray-600 dark:text-gray-400 italic text-center">No hospitals found nearby within {radiusKm} km radius.</span>
                  </div>
                )
              )}
            </div>
          </>
        )}

        {!locationError && !userLocation && (
          <div className="flex flex-col items-center justify-center py-12">
            <svg className="animate-spin h-10 w-10 text-green-500 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
            <span className="text-gray-600 dark:text-gray-400 italic text-center">Fetching your location...</span>
          </div>
        )}

        {/* Modal for Hospital Details */}
        {selectedHospital && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-60">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-11/12 md:w-2/3 lg:w-1/2 p-8 relative border-2 border-blue-200 dark:border-blue-900">
              <button
                onClick={() => setSelectedHospital(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-3xl focus:outline-none"
                aria-label="Close details"
              >
                <FontAwesomeIcon icon={faTimesCircle} />
              </button>
              <div className="flex items-center gap-4 mb-6">
                <FontAwesomeIcon icon={faHospital} className="text-blue-500 text-3xl" />
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{selectedHospital.name}</h3>
              </div>
              <div className="space-y-3 text-gray-700 dark:text-gray-300">
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faMapMarkerAlt} className="text-green-500" /><span><strong>Address:</strong> {selectedHospital.address}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faPhone} className="text-blue-500" /><span><strong>Phone:</strong> {selectedHospital.phone || 'N/A'}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faGlobe} className="text-purple-500" /><span><strong>Website:</strong> {selectedHospital.website !== 'Not available' ? (<a href={selectedHospital.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{selectedHospital.website}</a>) : ('Not available')}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faClock} className="text-yellow-500" /><span><strong>Opening Hours:</strong> {selectedHospital.opening_hours || 'N/A'}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faUserMd} className="text-pink-500" /><span><strong>Operator:</strong> {selectedHospital.operator || 'N/A'}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faBed} className="text-indigo-500" /><span><strong>Capacity:</strong> {selectedHospital.capacity || 'N/A'}</span></div>
                <div className="flex items-center gap-2"><FontAwesomeIcon icon={faMapMarkerAlt} className="text-green-500" /><span><strong>Distance:</strong> {Number(selectedHospital.distance).toFixed(2)} km</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HospitalLocatorPage;
