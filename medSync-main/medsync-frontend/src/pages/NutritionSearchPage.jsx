import React, { useState } from 'react';
import NutritionSearchBar from '../components/FoodSearchBar';
import NutritionSearchResults from '../components/FoodSearchResults';
import api from '../utils/api';

const NutritionSearchPage = () => {
  const [searchResults, setSearchResults] = useState([]); // State to store search results
  const [searchQuery, setSearchQuery] = useState(''); // State to track current search query (optional, but useful for debugging)
  const [loading, setLoading] = useState(false); // State to indicate loading status
  const [error, setError] = useState(null);      // State to store error messages

  const handleSearch = async (query) => {
    setSearchQuery(query); // Update searchQuery state (optional - for debugging/displaying search query)
    setSearchResults([]); // Clear previous search results
    setLoading(true);    // Set loading to true at the start of search
    setError(null);     // Clear any previous errors

    try {
      const response = await api.get('/api/nutrition/food-search', {
        params: { q: query } // Send search query as 'q' parameter to backend API
      });
      setSearchResults(response.data); // Update searchResults state with API response data
      setLoading(false); // Set loading to false after successful API call

    } catch (err) {
      console.error('Error searching nutrition data:', err.response ? err.response.data : err.message);
      setError(err.response?.data?.message || 'Failed to perform food search.'); // Set error message
      setLoading(false); // Set loading to false even on error
      setSearchResults([]); // Clear search results on error as well
    }
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Search Nutrition Information</h2>

      <NutritionSearchBar onSearch={handleSearch} />

      {loading && <p className="text-gray-600 dark:text-gray-400">Searching nutrition information...</p>} {/* Loading message */}
      {error && <p className="text-red-500">{error}</p>} {/* Error message */}

      <NutritionSearchResults results={searchResults} /> {/* Pass searchResults to NutritionSearchResults */}
    </div>
  );
};

export default NutritionSearchPage;