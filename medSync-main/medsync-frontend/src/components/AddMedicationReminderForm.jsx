import React, { useState } from 'react';
import api from '../utils/api';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPills, faClock, faStickyNote, faTimes, faCheck } from '@fortawesome/free-solid-svg-icons';

const AddMedicationReminderForm = ({ onReminderAdded, onCancel }) => {
  const [medication, setMedication] = useState('');
  const [dosage, setDosage] = useState('');
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!medication) {
      tempErrors.medication = 'Medication name is required.';
      isValid = false;
    }
    if (!dosage) {
      tempErrors.dosage = 'Dosage is required.';
      isValid = false;
    }
    if (!selectedTime) {
      tempErrors.time = 'Time is required.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError(null);
    if (validateForm()) {
      setIsSubmitting(true);

      const token = localStorage.getItem('authToken');
      try {
        const formattedTime = format(selectedTime, 'HH:mm');
        const response = await api.post('/api/medication-reminders', {
          medication,
          dosage,
          time: formattedTime,
          notes,
        }, {
          headers: { Authorization: `Bearer ${token}` },
        });

        toast.success('Reminder Created Successfully!');

        if (onReminderAdded) {
          onReminderAdded(response.data);
        }

        setMedication('');
        setDosage('');
        setSelectedTime(new Date());
        setNotes('');
        setErrors({});
        setIsSubmitting(false);

        if (onCancel) {
          onCancel();
        }

      } catch (error) {
        console.error('Error creating medication reminder:', error.response ? error.response.data : error.message);
        setApiError(error.response?.data?.message || 'Failed to create reminder. Please try again.');
        setIsSubmitting(false);
      }
    }
  };

  const handleTimeChange = (date) => {
    setSelectedTime(date);
  };

  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-2xl rounded-3xl p-8 border border-gray-100 dark:border-gray-700">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
          <FontAwesomeIcon icon={faPills} className="text-white text-2xl" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Add New Medication Reminder</h3>
        <p className="text-gray-600 dark:text-gray-400">Set up a personalized reminder to never miss your medication</p>
      </div>

      {apiError && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-center font-medium">{apiError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="medication" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3 flex items-center">
              <FontAwesomeIcon icon={faPills} className="mr-2 text-blue-600" />
              Medication Name
              <span className="text-gray-500 dark:text-gray-400 ml-1">*</span>
            </label>
            <input 
              type="text" 
              id="medication" 
              placeholder="e.g., Aspirin, Paracetamol" 
              className={`w-full px-4 py-3 border-2 rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${errors.medication ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'}`} 
              value={medication} 
              onChange={(e) => setMedication(e.target.value)} 
            />
            {errors.medication && <p className="text-red-500 text-sm mt-2 flex items-center"><FontAwesomeIcon icon={faTimes} className="mr-1" />{errors.medication}</p>}
          </div>

          <div>
            <label htmlFor="dosage" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3">
              Dosage
              <span className="text-gray-500 dark:text-gray-400 ml-1">*</span>
            </label>
            <input 
              type="text" 
              id="dosage" 
              placeholder="e.g., 100mg, 2 tablets" 
              className={`w-full px-4 py-3 border-2 rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${errors.dosage ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'}`} 
              value={dosage} 
              onChange={(e) => setDosage(e.target.value)} 
            />
            {errors.dosage && <p className="text-red-500 text-sm mt-2 flex items-center"><FontAwesomeIcon icon={faTimes} className="mr-1" />{errors.dosage}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="time" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3 flex items-center">
            <FontAwesomeIcon icon={faClock} className="mr-2 text-blue-600" />
            Reminder Time
            <span className="text-gray-500 dark:text-gray-400 ml-1">*</span>
          </label>
          <DatePicker
            selected={selectedTime}
            onChange={handleTimeChange}
            showTimeSelect
            showTimeSelectOnly
            timeIntervals={15}
            timeCaption="Time"
            dateFormat="h:mm aa"
            className={`w-full px-4 py-3 border-2 rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${errors.time ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'}`}
            placeholderText="Select reminder time"
          />
          {errors.time && <p className="text-red-500 text-sm mt-2 flex items-center"><FontAwesomeIcon icon={faTimes} className="mr-1" />{errors.time}</p>}
        </div>

        <div>
          <label htmlFor="notes" className="block text-gray-700 dark:text-gray-300 text-sm font-semibold mb-3 flex items-center">
            <FontAwesomeIcon icon={faStickyNote} className="mr-2 text-blue-600" />
            Notes / Instructions
            <span className="text-gray-500 dark:text-gray-400 ml-2">(Optional)</span>
          </label>
          <textarea 
            id="notes" 
            rows="4" 
            placeholder="Add any special instructions (e.g., Take with food, Avoid dairy products)" 
            className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none" 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)} 
          />
        </div>

        <div className="flex justify-end space-x-4 pt-6">
          <button 
            type="button" 
            onClick={onCancel} 
            disabled={isSubmitting} 
            className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={isSubmitting} 
            className={`px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Adding...</span>
              </>
            ) : (
              <>
                <FontAwesomeIcon icon={faCheck} className="text-sm" />
                <span>Add Reminder</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMedicationReminderForm;