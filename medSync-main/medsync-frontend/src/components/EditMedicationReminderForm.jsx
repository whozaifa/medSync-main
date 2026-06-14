import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const EditMedicationReminderForm = ({ reminder, onUpdate, onCancel }) => {
  const [medication, setMedication] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (reminder) {
      setMedication(reminder.medication || '');
      setDosage(reminder.dosage || '');
      setTime(reminder.time || '');
      setNotes(reminder.notes || '');
    }
  }, [reminder]);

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
    if (!time) {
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

      const updatedReminderData = {
        medication,
        dosage,
        time,
        notes,
      };

      try {
        const response = await api.put(`/api/medication-reminders/${reminder._id}`, updatedReminderData);

        // console.log('Reminder updated successfully:', response.data);
        toast.success('Reminder Updated Successfully!');
        if (onUpdate) {
          onUpdate(response.data);
        }
        setIsSubmitting(false);


      } catch (error) {
        console.error('Error updating medication reminder:', error.response ? error.response.data : error.message);
        setApiError(error.response?.data?.message || 'Failed to update reminder. Please try again.');
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mt-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Edit Medication Reminder</h3>
      {apiError && <p className="text-red-500 mb-4">{apiError}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="medication" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Medication Name</label>
          <input type="text" id="medication" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 ${errors.medication ? 'border-red-500' : ''}`} value={medication} onChange={(e) => setMedication(e.target.value)} />
          {errors.medication && <p className="text-red-500 text-xs italic">{errors.medication}</p>}
        </div>
        <div>
          <label htmlFor="dosage" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Dosage</label>
          <input type="text" id="dosage" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 ${errors.dosage ? 'border-red-500' : ''}`} value={dosage} onChange={(e) => setDosage(e.target.value)} />
          {errors.dosage && <p className="text-red-500 text-xs italic">{errors.dosage}</p>}
        </div>
        <div>
          <label htmlFor="time" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Time</label>
          <input type="time" id="time" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 ${errors.time ? 'border-red-500' : ''}`} value={time} onChange={(e) => setTime(e.target.value)} />
          {errors.time && <p className="text-red-500 text-xs italic">{errors.time}</p>}
        </div>
        <div>
          <label htmlFor="notes" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Notes (Optional)</label>
          <textarea id="notes" rows="2" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" placeholder="Any specific instructions?" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <div className="flex justify-between">
          <button type="submit" disabled={isSubmitting} className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 ${isSubmitting ? 'opacity-50 cursor-wait' : ''}`}>
            {isSubmitting ? 'Updating...' : 'Update Reminder'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}  
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditMedicationReminderForm;