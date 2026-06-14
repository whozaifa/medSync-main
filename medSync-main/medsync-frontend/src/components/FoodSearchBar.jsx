import React, { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes, faSpinner } from '@fortawesome/free-solid-svg-icons';
import ReactDOM from 'react-dom';

const SuggestionsPortal = ({ anchorRef, isOpen, children }) => {
  const [style, setStyle] = useState({});
  useEffect(() => {
    if (isOpen && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setStyle({
        position: 'absolute',
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
        zIndex: 9999
      });
    }
  }, [isOpen, anchorRef]);
  if (!isOpen) return null;
  return ReactDOM.createPortal(
    <div style={style}>{children}</div>,
    document.body
  );
};

const FoodSearchBar = ({ onSearch, onClearResults }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false); 
  const inputRef = useRef(null);
  const debounceTimeout = useRef(null);

  useEffect(() => {
    if (query && query.trim()) {
      const fetchSuggestions = async () => {
        setLoadingSuggestions(true);
        setSuggestions([]);
        try {
          const response = await api.get('/api/nutrition/suggestions', { params: { prefix: query } });
          setSuggestions(response.data);
          setLoadingSuggestions(false);
        } catch (err) {
          setError(err.response?.data?.message || 'Failed to load food suggestions.');
          setSuggestions([]);
          setLoadingSuggestions(false);
        }
      };
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      debounceTimeout.current = setTimeout(fetchSuggestions, 300);
      return () => clearTimeout(debounceTimeout.current);
    } else {
      setSuggestions([]);
      onClearResults();
    }
  },  [query, onClearResults]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/nutrition/nutrition', { params: { q: query } });
      onSearch(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to perform food search.');
      onSearch(null);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setError(null);
    inputRef.current && inputRef.current.focus();
    onClearResults();
  };

  const handleSuggestionClick = async (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/api/nutrition/nutrition', { params: { q: suggestion } });
      onSearch(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to perform food search.');
      onSearch(null);
    } finally {
      setLoading(false);
    }
  };

  // Hide dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setSuggestions([]);
      }
    };
    if (suggestions.length > 0) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [suggestions]);

  return (
    <div className="relative mb-4 w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-2">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-y-2 md:gap-x-2 w-full">
          <div className="relative w-full">
            <span className="pointer-events-none absolute top-1/2 left-3 transform -translate-y-1/2 flex items-center">
              <FontAwesomeIcon icon={faSearch} className="text-gray-400 text-sm sm:text-lg" />
            </span>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search for food (e.g., apple, chicken breast)"
              className="w-full pl-10 pr-10 py-2 sm:py-4 text-sm sm:text-lg border-2 border-gray-200 dark:border-gray-600 rounded-2xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 shadow-lg hover:shadow-xl h-10 sm:h-14"
              value={query}
              onChange={handleInputChange}
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200 z-10"
                style={{ pointerEvents: 'auto' }}
              >
                <FontAwesomeIcon icon={faTimes} className="text-sm sm:text-lg" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={loadingSuggestions}
            className={`w-full md:w-auto h-10 sm:h-14 px-3 sm:px-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center text-sm sm:text-lg ${loadingSuggestions ? 'opacity-50 cursor-wait' : ''}`}
          >
            {loading ? (
              <FontAwesomeIcon icon={faSpinner} spin className="text-sm sm:text-lg mr-2" />
            ) : (
              <FontAwesomeIcon icon={faSearch} className="text-sm sm:text-lg mr-2" />
            )}
            Search
          </button>
        </div>
        {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
      </form>

      {/* Suggestions Dropdown rendered in a portal */}
      <SuggestionsPortal anchorRef={inputRef} isOpen={suggestions.length > 0 || loadingSuggestions}>
        <div className="suggestions-dropdown bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-2xl shadow-2xl max-h-64 overflow-y-auto">
          {loadingSuggestions ? (
            <div className="flex items-center justify-center py-4">
              <FontAwesomeIcon icon={faSpinner} spin className="text-green-500 text-xl" />
              <span className="ml-2 text-gray-600 dark:text-gray-300">Loading...</span>
            </div>
          ) : (
            suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="px-4 py-3 text-gray-800 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer rounded-xl transition-all duration-200"
                onMouseDown={() => handleSuggestionClick(suggestion)}
                tabIndex={0}
              >
                {suggestion}
              </div>
            ))
          )}
        </div>
      </SuggestionsPortal>
    </div>
  );
};

export default FoodSearchBar;
