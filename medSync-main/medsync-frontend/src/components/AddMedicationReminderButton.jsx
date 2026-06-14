import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

const AddMedicationReminderButton = ({ onAddReminderClick }) => {
  return (
    <button
      onClick={onAddReminderClick}
      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-3 sm:py-3 sm:px-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 w-full max-w-xs flex-wrap text-sm sm:text-base"
    >
      <FontAwesomeIcon icon={faPlus} className="text-xs sm:text-sm" />
      <span className="truncate">Add New Reminder</span>
    </button>
  );
};

export default AddMedicationReminderButton;