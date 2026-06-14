import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import MedicationDetailsModal from './MedicationDetailsModal';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPills, faMicroscope, faShoppingCart, faInfoCircle, faPrescriptionBottle } from '@fortawesome/free-solid-svg-icons';

const MedicationSearchResults = ({ results }) => {
  const { addToCart } = useCart();
  const [selectedMedication, setSelectedMedication] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (medication) => {
    setSelectedMedication(medication);
    setIsModalOpen(true);
  };

  const handleAddToCartModal = (medication, quantity) => {
    addToCart(medication, quantity);
    setIsModalOpen(false);
    setSelectedMedication(null);
    toast.success(`${medication.brand_name} (Quantity: ${quantity}) added to cart!`);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMedication(null);
  };

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (!results || results.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
          <FontAwesomeIcon icon={faPills} className="text-gray-400 dark:text-gray-500 text-3xl" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Medications Found</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Try searching with different keywords or check your spelling.</p>
        <div className="flex flex-wrap justify-center gap-2">
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs">
            Try generic names
          </span>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs">
            Check spelling
          </span>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs">
            Use drug classes
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300 group">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg mr-3">
                    <FontAwesomeIcon icon={faPills} className="text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-200">
                    {result.brand_name}
                  </h3>
                </div>
                
                {/* Generic Alternatives */}
                {result.generic_alternatives && result.generic_alternatives.length > 0 && (
                  <div className="mb-3">
                    <div className="flex items-center mb-1">
                      <FontAwesomeIcon icon={faMicroscope} className="text-blue-500 text-sm mr-2" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Generic Alternatives</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                      {result.generic_alternatives.join(', ')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Drug Class */}
            <div className="mb-4">
              <div className="flex items-center mb-1">
                <FontAwesomeIcon icon={faPrescriptionBottle} className="text-purple-500 text-sm mr-2" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Drug Class</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{result.drug_class}</p>
            </div>

            {/* Indication */}
            <div className="mb-6">
              <div className="flex items-center mb-1">
                <FontAwesomeIcon icon={faInfoCircle} className="text-orange-500 text-sm mr-2" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Indication</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {truncateText(result.indication, 120)}
              </p>
            </div>

            {/* Action Button */}
            <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
              <button
                onClick={() => handleViewDetails(result)}
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <FontAwesomeIcon icon={faShoppingCart} className="text-sm" />
                <span>View Details & Buy</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Results Summary */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <FontAwesomeIcon icon={faPills} className="text-green-600 dark:text-green-400 mr-2" />
          <span className="text-sm font-medium text-green-700 dark:text-green-300">
            Found {results.length} medication{results.length !== 1 ? 's' : ''} matching your search
          </span>
        </div>
      </div>

      {isModalOpen && selectedMedication && (
        <MedicationDetailsModal
          medication={selectedMedication}
          onClose={handleCloseModal}
          onAddToCart={handleAddToCartModal}
        />
      )}
    </div>
  );
};

export default MedicationSearchResults;