// src/pages/MedicationRemindersPage.jsx
import React, { useState } from 'react';
import MedicationReminderList from '../components/MedicationReminderList';
import AddMedicationReminderButton from '../components/AddMedicationReminderButton';
import AddMedicationReminderForm from '../components/AddMedicationReminderForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPills, faBell, faClock } from '@fortawesome/free-solid-svg-icons';

const MedicationRemindersPage = () => {
  const [isAddingReminder, setIsAddingReminder] = useState(false);
  const [refreshReminders, setRefreshReminders] = useState(false); // State to trigger reminder refresh

  const handleAddReminderClick = () => {
    setIsAddingReminder(true);
  };

  const handleFormCancel = () => {
    setIsAddingReminder(false);
  };

  const handleReminderAdded = (newReminder) => {
    // console.log('Reminder added successfully:', newReminder);
    setIsAddingReminder(false);
    setRefreshReminders(prevState => !prevState); // Toggle state to trigger re-fetch in ReminderList
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <FontAwesomeIcon icon={faPills} className="text-white text-2xl" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Medication Reminders
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Never miss a dose! Set up personalized medication reminders to stay on track with your health routine.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <FontAwesomeIcon icon={faPills} className="text-blue-600 dark:text-blue-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Reminders</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <FontAwesomeIcon icon={faBell} className="text-green-600 dark:text-green-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Notifications</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">Enabled</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                <FontAwesomeIcon icon={faClock} className="text-purple-600 dark:text-purple-400 text-xl" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Next Reminder</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">--:--</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 p-8">
          {!isAddingReminder && (
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Reminders</h2>
              <div className="w-full md:w-auto">
                <AddMedicationReminderButton onAddReminderClick={handleAddReminderClick} />
              </div>
            </div>
          )}

          {isAddingReminder && (
            <AddMedicationReminderForm onReminderAdded={handleReminderAdded} onCancel={handleFormCancel} />
          )}

          <MedicationReminderList refresh={refreshReminders} />
        </div>
      </div>
    </div>
  );
};

export default MedicationRemindersPage;