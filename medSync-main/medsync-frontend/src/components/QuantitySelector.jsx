import React from 'react';

const QuantitySelector = ({ quantity, onQuantityChange }) => {
  const incrementQuantity = () => {
    onQuantityChange(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1) {
      onQuantityChange(value);
    }
  };


  return (
    <div className="inline-flex items-center rounded-md shadow-sm border border-gray-300 dark:border-gray-700"> {/* Container with border and shadow */}
      <button
        onClick={decrementQuantity}
        className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 px-2 py-1 rounded-l-md transition-colors duration-200" /* Tailwind CSS for buttons */
      >
        -
      </button>
      <input
        type="number"
        min="1"
        className="shadow-inner text-center w-14 py-1 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 border-x border-gray-300 dark:border-gray-700" /* Tailwind CSS for input */
        value={quantity}
        onChange={handleInputChange}
        aria-label="Quantity"
      />
      <button
        onClick={incrementQuantity}
        className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 px-2 py-1 rounded-r-md transition-colors duration-200" /* Tailwind CSS for buttons */
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;