import React, { useState } from 'react';
import QuantitySelector from './QuantitySelector'; // Ensure QuantitySelector component is correctly imported
import api from '../utils/api';
import { toast } from 'react-toastify';

const FoodSearchResults = ({ results, onAddToLog }) => {
  // console.log('FoodSearchResults - results prop:', results);
  const [quantities, setQuantities] = useState({}); // State to store quantities for each food item
  const [addingToLog, setIsAddingToLog] = useState(false);

  // Update quantity state for a given food item
  const handleQuantityChange = (foodName, quantity) => {
    setQuantities(prevQuantities => ({
      ...prevQuantities,
      [foodName]: quantity,
    }));
  };

  // Handle adding food to the log
  const handleAddToLogClick = async (foodItem) => {
    // console.log('handleAddToLogClick - foodItem parameter:', foodItem);
    setIsAddingToLog(true);
    const token = localStorage.getItem('authToken');
    const selectedQuantity = quantities[foodItem.name] || 1;

    try {
      // Use the shared api instance for consistent baseURL and headers
      const response = await api.post(
        '/api/food-log',
        {
          foodItem: foodItem, // Send the full food object
          quantity: selectedQuantity,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // console.log('Before alert - foodItem.name:', foodItem.name, ', quantities[foodItem.name]:', quantities[foodItem.name]);
      toast.success(`${selectedQuantity} serving(s) of ${foodItem.name} added to food log!`);
      setIsAddingToLog(false);
      // Only notify parent to refresh, don't pass response.data
      if (onAddToLog) {
        onAddToLog();
      }
    } catch (error) {
      console.error('Error adding food to log:', error.response ? error.response.data : error.message);
      toast.error('Failed to add food to log. Please try again.');
      setIsAddingToLog(false);
    }
  };

  // If no results, show fallback message
  if (!results) {
    return <p className="text-gray-600 dark:text-gray-400">No nutrition information found for this food.</p>;
  }

  return (
    <div className="mt-4">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
        <div className="p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{results.name}</h4>
          <p className="text-gray-700 dark:text-gray-300 mb-2">Category: {results.category}</p>
          <p className="text-gray-700 dark:text-gray-300 mb-2">Serving Size: {results.serving_size}</p>

          {/* Nutrition Information Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
            <div className="font-semibold text-gray-700 dark:text-gray-300">Calories:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.calories}</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Protein:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.protein}g</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Carbs:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.carbohydrates}g</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Fat:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.fat}g</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Fiber:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.fiber}g</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Sugars:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.sugars}g</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Sodium:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.sodium}mg</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Calcium:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.calcium}mg</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Iron:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.iron}mg</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Vitamin C:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.vitamin_c}mg</div>

            <div className="font-semibold text-gray-700 dark:text-gray-300">Potassium:</div>
            <div className="text-gray-900 dark:text-gray-200">{results.potassium}mg</div>
          </div>

          {/* Quantity Selector and Add to Log Button */}
          <div className="flex justify-between items-center mt-6">
            <QuantitySelector
              quantity={quantities[results.name] || 1}
              onQuantityChange={(qty) => handleQuantityChange(results.name, qty)}
            />
           <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium sticky right-0 bg-white dark:bg-gray-800 z-10 lg:table-cell sm:block">
              <button
                onClick={() => handleAddToLogClick(results)}
                disabled={addingToLog}
                className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-105 active:opacity-90`} // Added transition, scale-up on hover, opacity change on active
              >
                {addingToLog ? 'Adding...' : 'Add to Log'}
              </button>
            </td>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodSearchResults;
