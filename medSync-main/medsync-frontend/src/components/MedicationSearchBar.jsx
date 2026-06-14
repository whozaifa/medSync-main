import React, { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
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

const MedicationSearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const searchInputRef = useRef(null);
  const debounceTimeout = useRef(null);
  const navigate = useNavigate();

  // Fetch suggestions with debounce
  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      setIsDropdownOpen(false);
      setLoadingSuggestions(false);
      return;
    }
    setLoadingSuggestions(true);
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(async () => {
      try {
        const response = await api.get('/api/medications/suggestions', {
          params: { prefix: query }
        });
        setSuggestions(response.data);
        setIsDropdownOpen(true);
      } catch (error) {
        setSuggestions([]);
        setIsDropdownOpen(false);
      } finally {
        setLoadingSuggestions(false);
      }
    }, 300);
    return () => clearTimeout(debounceTimeout.current);
  }, [query]);

  const handleInputChange = (event) => {
    setQuery(event.target.value);
    if (!event.target.value) {
      setSuggestions([]);
      setIsDropdownOpen(false);
      if (onSearch) onSearch(''); // Clear results in parent
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    setIsDropdownOpen(false);
    // Do NOT trigger search automatically
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (query.trim()) {
      setSuggestions([]);
      setIsDropdownOpen(false);
      if (onSearch) onSearch(query);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setIsDropdownOpen(false);
    searchInputRef.current.focus();
    if (onSearch) onSearch('');
  };

  // Hide dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(e.target)
      ) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isDropdownOpen]);

  return (
    <div className="relative max-w-4xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-y-2 md:gap-x-2 w-full">
          <div className="relative w-full">
            <span className="pointer-events-none absolute top-1/2 left-3 transform -translate-y-1/2 flex items-center">
              <FontAwesomeIcon icon={faSearch} className="text-gray-400 text-base sm:text-lg" />
            </span>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search medications, generic names, or drug classes..."
              className="w-full pl-10 pr-3 py-2 sm:py-3 text-sm sm:text-base border-2 border-gray-200 dark:border-gray-600 rounded-2xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 shadow-lg hover:shadow-xl h-10 sm:h-12"
              value={query}
              onChange={handleInputChange}
              onFocus={() => setIsDropdownOpen(suggestions.length > 0 && query.length > 0)}
              onBlur={(e) => {
                setTimeout(() => {
                  if (!e.relatedTarget || !e.relatedTarget.closest('.suggestions-dropdown')) {
                    setIsDropdownOpen(false);
                  }
                }, 100);
              }}
              autoComplete="off"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="mx-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200 z-10"
              style={{ pointerEvents: 'auto' }}
            >
              <FontAwesomeIcon icon={faTimes} className="text-lg" />
            </button>
          )}
          <button
            type="submit"
            className="w-full md:w-auto h-10 sm:h-12 px-3 sm:px-6 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center text-sm sm:text-base"
          >
            <FontAwesomeIcon icon={faSearch} className="text-sm sm:text-lg mr-2" />
            Search
          </button>
        </div>
      </form>

      {/* Suggestions Dropdown rendered in a portal */}
      <SuggestionsPortal anchorRef={searchInputRef} isOpen={isDropdownOpen && (suggestions.length > 0 || loadingSuggestions)}>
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

export default MedicationSearchBar;