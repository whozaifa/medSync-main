import React, { useState, useEffect } from 'react';
import { calculateDueDate } from '../utils/vaccinationUtils'; // We'll create this utility function

const VaccinationAlertList = ({ schedule, userDOB }) => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedAlert) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [selectedAlert]);

  if (!userDOB) {
    return <p className="text-gray-600 dark:text-gray-400">User Date of Birth is not available to calculate vaccination alerts.</p>;
  }

  const vaccinationAlerts = schedule.map(item => {
    const dueDate = calculateDueDate(userDOB, item.time);
    return {
      vaccine: item.vaccine,
      time: item.time,
      dueDate: dueDate ? dueDate.toLocaleDateString() : 'N/A', // Format date or show 'N/A' if calculation fails
      isDue: dueDate ? dueDate <= new Date() : false, // Check if due date is in the past or present
    };
  });

  // Modal for mobile detail view
  const Modal = ({ alert, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 w-11/12 max-w-xs mx-auto relative animate-fadeIn">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-xl font-bold focus:outline-none"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white text-center">Vaccine Details</h3>
        <div className="space-y-3">
          <div>
            <span className="block text-xs text-gray-500 dark:text-gray-400">Vaccine</span>
            <span className="block text-base font-semibold text-gray-900 dark:text-white">{alert.vaccine}</span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 dark:text-gray-400">Recommended Time</span>
            <span className="block text-base text-gray-800 dark:text-gray-200">{alert.time}</span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 dark:text-gray-400">Due Date</span>
            <span className="block text-base text-gray-800 dark:text-gray-200">{alert.dueDate}</span>
          </div>
          <div>
            <span className="block text-xs text-gray-500 dark:text-gray-400">Status</span>
            {alert.isDue ? (
              <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 font-semibold text-xs sm:text-sm shadow">Due Now</span>
            ) : (
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 font-semibold text-xs sm:text-sm shadow">Upcoming</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mt-4 fade-in-card">
      {vaccinationAlerts.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No vaccination schedule available.</p>
      ) : (
        <div className="overflow-x-auto">
          <div className="bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-md p-0 sm:p-2">
            <div className="relative">
              {/* Desktop Table */}
              <table className="min-w-full text-sm sm:text-base hidden sm:table">
                <thead className="bg-gray-100 dark:bg-gray-700 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Vaccine</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Recommended Time</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Due Date</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
              </table>
              <div className="max-h-80 overflow-y-auto custom-scrollbar hidden sm:block">
                <table className="min-w-full text-sm sm:text-base">
                  <tbody>
                    {vaccinationAlerts.map((alert, index) => (
                      <tr
                        key={index}
                        className={
                          `${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/60' : 'bg-white dark:bg-gray-900/60'} ` +
                          (alert.isDue ? 'border-l-4 border-red-500 dark:border-red-400' : 'border-l-4 border-transparent')
                        }
                      >
                        <td className="px-4 py-4 whitespace-nowrap text-gray-900 dark:text-white font-medium flex items-center gap-2">
                          {alert.isDue && (
                            <span className="inline-block w-2 h-2 rounded-full bg-red-500 dark:bg-red-400 animate-pulse"></span>
                          )}
                          {alert.vaccine}
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300">{alert.time}</td>
                        <td className="px-4 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300">{alert.dueDate}</td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          {alert.isDue ? (
                            <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 font-semibold text-xs sm:text-sm shadow">Due Now</span>
                          ) : (
                            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 font-semibold text-xs sm:text-sm shadow">Upcoming</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile List */}
              <div className="block sm:hidden divide-y divide-gray-200 dark:divide-gray-700 max-h-[80vh] overflow-y-auto custom-scrollbar">
                {vaccinationAlerts.map((alert, index) => (
                  <button
                    key={index}
                    className={
                      `w-full text-left px-4 py-4 flex items-center gap-3 focus:outline-none transition-colors ` +
                      `${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/60' : 'bg-white dark:bg-gray-900/60'} ` +
                      (alert.isDue ? 'border-l-4 border-red-500 dark:border-red-400' : 'border-l-4 border-transparent')
                    }
                    onClick={() => setSelectedAlert(alert)}
                    aria-label={`Show details for ${alert.vaccine}`}
                  >
                    {alert.isDue && (
                      <span className="inline-block w-2 h-2 rounded-full bg-red-500 dark:bg-red-400 animate-pulse"></span>
                    )}
                    <span className="font-semibold text-gray-900 dark:text-white flex-1">{alert.vaccine}</span>
                    <span className="inline-block px-2 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-xs text-gray-700 dark:text-gray-300 font-semibold">
                      {alert.isDue ? 'Due Now' : 'Upcoming'}
                    </span>
                  </button>
                ))}
              </div>
              {selectedAlert && <Modal alert={selectedAlert} onClose={() => setSelectedAlert(null)} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VaccinationAlertList;
