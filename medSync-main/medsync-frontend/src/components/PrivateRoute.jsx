import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../utils/api';

const PrivateRoute = ({ children, userType: requiredUserType }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [userType, setUserType] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        let res;
        if (requiredUserType === 'seller') {
          res = await api.get('/api/sellers/profile');
        } else {
          res = await api.get('/api/user/profile');
        }
        setIsAuthenticated(true);
        setUserType(res.data.userType);
      } catch (err) {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [requiredUserType]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[40vh]"><span className="text-lg text-gray-600 dark:text-gray-300">Checking authentication...</span></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredUserType && userType !== requiredUserType) {
    // Redirect to unauthorized page or home if role doesn't match
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;