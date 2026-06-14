import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPills, faMicroscope, faPrescriptionBottle, faInfoCircle, faTimes, faShoppingCart, faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';

const MedicationDetailsModal = ({ medication, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCartClick = () => {
    onAddToCart(medication, quantity);
    onClose();
  };

  const incrementQuantity = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prevQuantity => prevQuantity - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div className="fixed inset-0 bg-gray-500 dark:bg-gray-900 bg-opacity-75 dark:bg-opacity-80 transition-opacity backdrop-blur-sm" aria-hidden="true" onClick={onClose}></div>

        {/* Modal panel */}
        <div className="relative inline-block align-bottom bg-white dark:bg-gray-800 rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <FontAwesomeIcon icon={faPills} className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-white" id="modal-title">
                  {medication.brand_name}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 transition-colors duration-200 p-2 rounded-full hover:bg-white/10"
              >
                <FontAwesomeIcon icon={faTimes} className="text-lg" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            <div className="space-y-6">
              {/* Generic Alternatives */}
              {medication.generic_alternatives && medication.generic_alternatives.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                  <div className="flex items-center mb-2">
                    <FontAwesomeIcon icon={faMicroscope} className="text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="font-semibold text-blue-800 dark:text-blue-200">Generic Alternatives</span>
                  </div>
                  <p className="text-blue-700 dark:text-blue-300 font-medium">
                    {medication.generic_alternatives.join(', ')}
                  </p>
                </div>
              )}

              {/* Drug Class */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <FontAwesomeIcon icon={faPrescriptionBottle} className="text-purple-600 dark:text-purple-400 mr-2" />
                  <span className="font-semibold text-purple-800 dark:text-purple-200">Drug Class</span>
                </div>
                <p className="text-purple-700 dark:text-purple-300">{medication.drug_class || 'N/A'}</p>
              </div>

              {/* Indication */}
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4">
                <div className="flex items-center mb-2">
                  <FontAwesomeIcon icon={faInfoCircle} className="text-orange-600 dark:text-orange-400 mr-2" />
                  <span className="font-semibold text-orange-800 dark:text-orange-200">Indication</span>
                </div>
                <p className="text-orange-700 dark:text-orange-300 leading-relaxed">
                  {medication.indication || 'N/A'}
                </p>
              </div>

              {/* Price */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-green-800 dark:text-green-200">Price</span>
                  <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${medication.price || 'N/A'}
                  </span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Quantity:</label>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      className="w-10 h-10 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 font-bold rounded-lg transition-all duration-200 flex items-center justify-center"
                      onClick={decrementQuantity}
                    >
                      <FontAwesomeIcon icon={faMinus} className="text-sm" />
                    </button>
                    <span className="w-12 text-center text-lg font-bold text-gray-900 dark:text-white">{quantity}</span>
                    <button
                      type="button"
                      className="w-10 h-10 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 font-bold rounded-lg transition-all duration-200 flex items-center justify-center"
                      onClick={incrementQuantity}
                    >
                      <FontAwesomeIcon icon={faPlus} className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Total Price */}
              <div className="bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Total Price:</span>
                  <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${medication.price ? (medication.price * quantity).toFixed(2) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 flex flex-col sm:flex-row sm:justify-end sm:space-x-3 space-y-3 sm:space-y-0">
            <button
              type="button"
              className="w-full sm:w-auto px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              onClick={handleAddToCartClick}
            >
              <FontAwesomeIcon icon={faShoppingCart} className="text-sm" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicationDetailsModal;