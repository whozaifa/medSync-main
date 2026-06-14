import React, { useState } from 'react';
import MedicationSearchBar from '../components/MedicationSearchBar';
import MedicationSearchResults from '../components/MedicationSearchResults';
import api from '../utils/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faPills, faMicroscope, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

const MedicationSearchPage = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    setSearchResults([]);
    setError(null);

    if (!query.trim()) {
      setLoading(false);
      setSearchResults([]); // Clear results if query is empty
      return; // Do not call the API
    }

    setLoading(true);
    try {
      const response = await api.get('/api/medications/search', {
        params: { q: query }
      });
      setSearchResults(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to perform medication search.');
      setLoading(false);
      setSearchResults([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl mb-6 shadow-lg">
            <FontAwesomeIcon icon={faSearch} className="text-white text-2xl" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Medication Search
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find the right medication for your needs. Search by brand name, generic name, or drug class.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <FontAwesomeIcon icon={faPills} className="text-green-600 dark:text-green-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Available Medications</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">1000+</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <FontAwesomeIcon icon={faMicroscope} className="text-blue-600 dark:text-blue-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Generic Options</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">500+</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                <FontAwesomeIcon icon={faShieldAlt} className="text-purple-600 dark:text-purple-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Verified Sources</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">FDA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 p-8 mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Find Your Medication</h2>
            <p className="text-gray-600 dark:text-gray-400">Search by medication name, generic alternatives, or drug class</p>
          </div>
          <MedicationSearchBar onSearch={handleSearch} />
        </div>

        {/* Results Section */}
        <div className="relative z-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 p-8">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400 text-lg">Searching medications...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
              <p className="text-red-600 dark:text-red-400 font-medium">Error: {error}</p>
            </div>
          )}

          {!loading && !error && searchQuery && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Search Results for "{searchQuery}"
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Found {searchResults.length} medication{searchResults.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}

          <MedicationSearchResults results={searchResults} />
        </div>
      </div>
    </div>
  );
};

export default MedicationSearchPage;