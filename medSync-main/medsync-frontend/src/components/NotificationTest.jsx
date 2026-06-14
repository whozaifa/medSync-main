import React, { useEffect, useState } from 'react';

const NotificationTest = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const handleRequestPermission = async () => {
    const newPermission = await Notification.requestPermission();
    setPermission(newPermission);
    console.log(`Notification permission: ${newPermission}`);
  };

  const showTestNotification = () => {
    if (permission === 'granted') {
      new Notification('MedSync Reminder', {
        body: 'Time to take your medication!',
      });
    } else {
      console.warn('Notification permission not granted.');
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Notification Test Component</h2>
      <p className="mb-4">Click the buttons below to test browser notifications.</p>
      
      <button
        onClick={handleRequestPermission}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-2"
      >
        Request Notification Permission
      </button>
      
      <br />
      
      <button
        onClick={showTestNotification}
        disabled={permission !== 'granted'}
        className={`bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${permission !== 'granted' ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        Show Test Notification
      </button>
      
    </div>
  );
};

export default NotificationTest;
