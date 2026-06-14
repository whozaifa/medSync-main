import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import EditMedicationReminderForm from './EditMedicationReminderForm'; // Import EditForm
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faPills } from '@fortawesome/free-solid-svg-icons';

const MedicationReminderList = ({ refresh }) => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editingReminderId, setEditingReminderId] = useState(null); // State to track editing reminder ID
  const [reminderToEdit, setReminderToEdit] = useState(null); 

  useEffect(() => {
    const fetchReminders = async () => {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('authToken');

      try {
        const response = await api.get('/api/medication-reminders');
        setReminders(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching medication reminders:', err.response ? err.response.data : err.message);
        setError(err.response?.data?.message || 'Failed to load medication reminders.');
        setLoading(false);
      }
    };

    fetchReminders();
  }, [refresh]);


  const onDeleteReminder = async (reminderId) => {
    if (isDeleting) return; // Prevent multiple delete requests
    setIsDeleting(true);
    setDeleteError(null); // Clear any previous delete errors

    const token = localStorage.getItem('authToken');
    try {
      await api.delete(`/api/medication-reminders/${reminderId}`);

      // Update frontend state to remove the deleted reminder
      setReminders(reminders.filter(reminder => reminder._id !== reminderId));
      toast.success('Reminder deleted successfully!');

    } catch (error) {
      console.error('Error deleting medication reminder:', error.response ? error.response.data : error.message);
      setDeleteError(error.response?.data?.message || 'Failed to delete reminder.');
      // Optionally, provide user feedback about deletion failure (e.g., setError for a general error display area, or setDeleteError for specific row error)
    } finally {
      setIsDeleting(false); // Re-enable delete button
    }
  };
  const handleEditClick = (reminder) => {
    setReminderToEdit(reminder); // Set reminder data for editing
    setEditingReminderId(reminder._id); // Set editing reminder ID, to show the edit form
  };

  const onCancelEdit = () => {
    setEditingReminderId(null); // Clear editing ID, to hide the edit form
    setReminderToEdit(null); // Clear reminder to edit
  };

  const onUpdateReminder = async (updatedReminder) => { // Modified to accept updatedReminder as argument
    const token = localStorage.getItem('authToken');
    try {
      const response = await api.put(`/api/medication-reminders/${updatedReminder._id}`, updatedReminder);

      const updatedReminderData = response.data; // Get the full updated reminder object from response
      setReminders(reminders.map(r => r._id === updatedReminderData._id ? updatedReminderData : r)); // Update state with full object
      setEditingReminderId(null);
      setReminderToEdit(null);
      toast.success('Reminder updated successfully!');

    } catch (error) {
      console.error('Error updating medication reminder:', error.response ? error.response.data : error.message);
      toast.error('Failed to update reminder.');
    }
  };
 
  useEffect(() => {
    // 1. Request Notification Permission on component mount
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        // console.log('Notification permission granted.');
      } else if (permission === 'denied') {
        console.warn('Notification permission denied.');
      } else if (permission === 'default') {
        // console.log('Notification permission in default state.');
      }
    });

    // 2. Schedule notifications for reminders
    reminders.forEach(reminder => {
      scheduleNotification(reminder);
    });

  }, [reminders]); // Re-run effect when reminders change (on load, add, edit, delete)



  const scheduleNotification = (reminder) => {
    const reminderTime = new Date(); // For simplicity, using current time for now. **In real app, parse reminder.time and set actual reminder time.**
    reminderTime.setSeconds(reminderTime.getSeconds() + 10); // Example: Show notification 10 seconds from now for testing

    const timeDiff = reminderTime.getTime() - Date.now();

    if (timeDiff > 0) {
      setTimeout(() => {
        showNotification(reminder);
      }, timeDiff);
      // console.log(`Notification scheduled for ${reminder.medication} at ${reminderTime.toLocaleTimeString()}`);
    }
  };


  const showNotification = (reminder) => {
    if (Notification.permission === 'granted') {
      try {
        new Notification('MedSync Reminder', { 
          body: `Time to take your ${reminder.medication} (${reminder.dosage})`, 
          icon: '/vite.svg', 
        });
      } catch (notificationError) { // <--- **Catch any errors during notification creation**
        console.error('Error showing notification:', notificationError); // <--- **Log any errors**
      }
    }
  };



  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Loading medication reminders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
        <p className="text-red-600 dark:text-red-400 font-medium">Error: {error}</p>
      </div>
    );
  }

  if (deleteError) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
        <p className="text-red-600 dark:text-red-400 font-medium">{deleteError}</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      {reminders.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <FontAwesomeIcon icon={faPills} className="text-gray-400 dark:text-gray-500 text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Reminders Yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Start by adding your first medication reminder to stay on track with your health routine.</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200"
          >
            Add Your First Reminder
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reminders.map(reminder => (
            <div key={reminder._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{reminder.medication}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{reminder.dosage}</p>
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400 mb-3">
                    <FontAwesomeIcon icon={faClock} className="mr-2" />
                    <span className="font-medium">{reminder.time}</span>
                  </div>
                  {reminder.notes && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                      {reminder.notes}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button
                  onClick={() => handleEditClick(reminder)}
                  className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium text-sm px-3 py-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteReminder(reminder._id)}
                  disabled={isDeleting}
                  className={`text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium text-sm px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 ${isDeleting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {editingReminderId && reminderToEdit && (
        <div className="mt-8">
          <EditMedicationReminderForm
            reminder={reminderToEdit}
            onUpdate={onUpdateReminder}
            onCancel={onCancelEdit}
          />
        </div>
      )}
    </div>
  );
};

export default MedicationReminderList;