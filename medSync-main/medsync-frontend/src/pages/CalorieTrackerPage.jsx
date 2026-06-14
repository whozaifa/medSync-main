import React, { useState, useMemo, useEffect } from 'react';
import FoodSearchBar from '../components/FoodSearchBar';
import FoodSearchResults from '../components/FoodSearchResults';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAppleAlt, faChartLine, faUtensils, faHeartbeat, faCalculator } from '@fortawesome/free-solid-svg-icons';

const CalorieTrackerPage = () => {
  const [searchResults, setSearchResults] = useState(null);
  const [foodLog, setFoodLog] = useState([]); // Initialize as empty, will be fetched dynamically
  const [weeklyFoodLogData, setWeeklyFoodLogData] = useState([]); // Initialize as empty, will be fetched dynamically
  const [loadingDailyLog, setLoadingDailyLog] = useState(true);
  const [dailyLogError, setDailyLogError] = useState(null);
  const [loadingWeeklyChart, setLoadingWeeklyChart] = useState(true);
  const [weeklyChartError, setWeeklyChartError] = useState(null);
  const [heightUnit, setHeightUnit] = useState('cm'); // State for height unit - 'cm' or 'feet-inches'
  const [weightUnit, setWeightUnit] = useState('kg'); // State for weight unit - 'kg' or 'pounds'
  const [heightInput, setHeightInput] = useState(''); // Unified height input state (will handle cm or feet-inches)
  const [weightInput, setWeightInput] = useState(''); // Unified weight input state (will handle kg or pounds)
  const [bmiResult, setBmiResult] = useState(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [bmiRecommendation, setBmiRecommendation] = useState('');
  const [isCalculatingBMI, setIsCalculatingBMI] = useState(false); // Loading state for BMI calculation
  
  const handleFoodSearch = (nutritionData) => {
    setSearchResults(nutritionData);
  };

  const handleAddToFoodLog = (logEntry) => {
    fetchDailyFoodLog();
    setSearchResults(null);
  };

  // Defensive: Only include entries with a valid foodItem and calories
  const validFoodLog = foodLog.filter(item => item.foodItem && typeof item.foodItem.calories === 'number' && item.quantity);

  const calculateTotalCalories = () => {
    return validFoodLog.reduce(
      (totalCalories, item) => {
        const caloriesPerServing = item.foodItem.calories;
        return totalCalories + (caloriesPerServing * (item.quantity || 1));
      },
      0
    );
  };

  const totalCalories = calculateTotalCalories();

  const weeklyCalorieData = useMemo(() => {
    return weeklyFoodLogData.map(dayData => {
      const dailyCalories = dayData.calories || 0; // Directly use dailyCalories from fetched data
      return {
        date: dayData.date,
        calories: dailyCalories,
      };
    });
  }, [weeklyFoodLogData]); // Depend on weeklyFoodLogData

  const handleClearSearchResults = () => {
    setSearchResults(null);
  };

  const handleRemoveFromFoodLog = async (logEntryId, indexToRemove) => { // Modified: Pass logEntryId and index
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.delete(`/api/food-log/${logEntryId}`, { // Call DELETE API
        headers: { Authorization: `Bearer ${token}` },
      });

      // console.log('Food log entry deleted successfully:', response.data);
      toast.success('Food log entry entered successfully!');

      // Update foodLog state to remove the deleted item
      setFoodLog(prevLog => prevLog.filter((_, index) => index !== indexToRemove));

    } catch (error) {
      console.error('Error deleting food log entry:', error.response ? error.response.data : error.message);
      toast.error('Failed to remove food log entry. Please try again.'); // Basic error feedback
    }
  };




  const fetchDailyFoodLog = async () => {
    setLoadingDailyLog(true);
    setDailyLogError(null);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.get('/api/food-log/daily-log', { 
        headers: { Authorization: `Bearer ${token}` },
      });
      setFoodLog(response.data);
      setLoadingDailyLog(false);
    } catch (error) {
      console.error('Error fetching daily food log:', error.response ? error.response.data : error.message);
      setDailyLogError(error.response?.data?.message || 'Failed to load daily food log.');
      setFoodLog([]);
      setLoadingDailyLog(false);
    }
  };

  const fetchWeeklyCalorieData = async () => {
    setLoadingWeeklyChart(true);
    setWeeklyChartError(null);
    const token = localStorage.getItem('authToken');

    try {
      const response = await api.get('/api/food-log/weekly-calories', { 
        headers: { Authorization: `Bearer ${token}` },
      });
      setWeeklyFoodLogData(response.data);
      setLoadingWeeklyChart(false);

    } catch (error) {
      console.error('Error fetching weekly calorie data:', error.response ? error.response.data : error.message);
      setWeeklyChartError(error.response?.data?.message || 'Failed to load weekly calorie data.');
      setWeeklyFoodLogData([]);
      setLoadingWeeklyChart(false);
    }
  };


  useEffect(() => {
    fetchDailyFoodLog();
    fetchWeeklyCalorieData();
  }, []);

  const calculateBMI = () => {
    setIsCalculatingBMI(true); // Start loading state for BMI calculation
    setBmiResult(null); // Clear previous results
    setBmiCategory('');
    setBmiRecommendation('');

    if (!heightInput || !weightInput) {
      toast.error('Please enter both height and weight to calculate BMI.');
      setIsCalculatingBMI(false); // End loading state
      return;
    }

    let heightInMeters = 0;
    let weightInKg = 0;

    // Unit Conversion Logic
    if (heightUnit === 'cm') {
      heightInMeters = parseFloat(heightInput) / 100;
    } else if (heightUnit === 'feet-inches') {
      const [feet, inches] = heightInput.split('-').map(Number); // Expecting format "feet-inches" (e.g., "5-7")
      heightInMeters = (feet * 0.3048) + (inches * 0.0254); // Feet and inches to meters conversion
    }

    if (weightUnit === 'kg') {
      weightInKg = parseFloat(weightInput);
    } else if (weightUnit === 'pounds') {
      weightInKg = parseFloat(weightInput) * 0.453592; // Pounds to kg conversion
    }


    const calculatedBMI = weightInKg / (heightInMeters * heightInMeters);
    setBmiResult(calculatedBMI.toFixed(1));

    let category = '';
    let recommendation = '';

    if (calculatedBMI < 18.5) {
      category = 'Underweight';
      recommendation = 'Underweight: It is important to ensure you are getting adequate nutrition. Focus on a balanced diet rich in calories and nutrients. Consider consulting a doctor or a registered dietitian for personalized advice.'; // More detailed recommendation
    } else if (calculatedBMI >= 18.5 && calculatedBMI <= 24.9) {
      category = 'Normal weight';
      recommendation = 'Normal weight: Great job! Maintain your current healthy lifestyle by continuing to eat a balanced diet and engaging in regular physical activity.'; // More encouraging recommendation
    } else if (calculatedBMI >= 25 && calculatedBMI <= 29.9) {
      category = 'Overweight';
      recommendation = 'Overweight: Being overweight can increase health risks. Consider making lifestyle changes such as reducing calorie intake and increasing physical activity. Consulting a healthcare provider for guidance is advisable.'; // More specific recommendation
    } else if (calculatedBMI >= 30) {
      category = 'Obese';
      recommendation = 'Obese: Obesity significantly increases the risk of various health conditions. It is strongly recommended to consult a doctor or a registered dietitian to develop a comprehensive weight management plan and address potential health risks.'; // Stronger, more direct recommendation
    }

    setBmiCategory(category);
    setBmiRecommendation(recommendation);
    setIsCalculatingBMI(false); // End loading state after calculation
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl mb-6 shadow-lg">
            <FontAwesomeIcon icon={faAppleAlt} className="text-white text-3xl" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Calorie Tracker
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Track your daily calories, log your meals, and monitor your health trends with ease.
          </p>
        </div>

        {/* Section 1: Food Search & Nutrition Information */}
        <section className="mb-12 p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-2xl rounded-3xl border border-gray-100 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-xl flex items-center justify-center mr-4">
              <FontAwesomeIcon icon={faUtensils} className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">Find Nutrition Information</h3>
          </div>
          <FoodSearchBar onSearch={handleFoodSearch} onClearResults={handleClearSearchResults} />

          <div className="mt-6">
            {searchResults === null ? (
              <p className="text-gray-600 dark:text-gray-400 italic">
                Search for food to see detailed nutrition information.
              </p>
            ) : (
              <FoodSearchResults results={searchResults} onAddToLog={handleAddToFoodLog} />
            )}
          </div>
        </section>

        {/* Section 2: Daily Food Log & Weekly Trend Chart */}
        <section className="mb-12 p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-2xl rounded-3xl border border-gray-100 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center mr-4">
              <FontAwesomeIcon icon={faChartLine} className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">My Daily Food Log & Weekly Trend</h3>
          </div>

          {/* Daily Food Log Section */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Daily Food Log</h4>
            {loadingDailyLog && <p className="text-gray-600 dark:text-gray-400 italic">Loading daily food log...</p>}
            {dailyLogError && <p className="text-red-500">{dailyLogError}</p>}
            {!loadingDailyLog && !dailyLogError && validFoodLog.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 italic">Your food log is currently empty.</p>
            ) : (
              <div className="max-h-96 overflow-y-auto scrollbar-none pr-2 hide-scrollbar space-y-3">
                {validFoodLog.map((item, index) => (
                  <div key={item._id || index} className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 rounded-xl flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 shadow-sm border border-gray-100 dark:border-gray-800 overflow-visible">
                    <div className="min-w-0 flex-1">
                      <p className="text-gray-900 dark:text-white font-semibold text-base sm:text-lg break-words">{item.foodItem && item.foodItem.name ? item.foodItem.name : 'Food Name N/A'}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full">Quantity: {item.quantity || 1}</span>
                        <span className="inline-block bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-semibold px-3 py-1 rounded-full">Calories/Serving: {item.foodItem && item.foodItem.calories !== undefined ? item.foodItem.calories : 'N/A'} kcal</span>
                        <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-xs font-semibold px-3 py-1 rounded-full">Total: {item.foodItem && item.foodItem.calories !== undefined ? (item.foodItem.calories * (item.quantity || 1)) : 'N/A'} kcal</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveFromFoodLog(item._id, index)}
                      className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none transition-all duration-200 transform hover:scale-110 active:scale-95 opacity-90 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-full w-full sm:w-auto"
                      aria-label="Remove from log"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Total Calories Summary */}
          <div className="bg-blue-50 dark:bg-blue-900 rounded-2xl p-8 text-center shadow-md mt-8">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Calories Today</h4>
            <p className="text-5xl font-extrabold text-blue-600 dark:text-blue-400 animate-pulse">{totalCalories} kcal</p>
            {validFoodLog.length > 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Total calories from your daily food log</p>
            )}
          </div>

          {/* Weekly Calorie Trend Chart */}
          <div className="mt-12">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Weekly Calorie Trend (Last 7 Days)</h4>
            {loadingWeeklyChart && <p className="text-gray-600 dark:text-gray-400 italic">Loading weekly calorie chart...</p>} 
            {weeklyChartError && <p className="text-red-500">{weeklyChartError}</p>} 
            {!loadingWeeklyChart && !weeklyChartError && weeklyCalorieData.length > 0 ? ( 
              <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-6 shadow-md">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyCalorieData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="date" tickLine={false} stroke="#757575" />
                    <YAxis tickLine={false} stroke="#757575" />
                    <Tooltip  contentStyle={{ backgroundColor: '#f0f0f0', color: '#333', border: '1px solid #ccc', borderRadius: '4px', padding: '10px' }} 
                      itemStyle={{ color: '#333', fontWeight: 'bold' }} 
                      labelStyle={{ color: '#333', fontWeight: 'bold' }} 
                      wrapperStyle={{ backgroundColor: '#fff', boxShadow: '0px 2px 5px rgba(0,0,0,0.3)' }} />
                    <Legend verticalAlign="top" height={36} wrapperStyle={{ paddingTop: 10 }} />
                    <Line type="natural" dataKey="calories" stroke="#3b82f6" strokeWidth={2} name="Daily Calories" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400 italic">No weekly calorie data available yet.</p>
            )}
          </div>
        </section> 
        
        {/* Section 3: BMI Calculator - ENHANCED UI - Unit Selection, Recommendations, Visual Feedback */}
        <section className="mb-12 p-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700">
          <div className="flex items-center mb-6 justify-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center mr-4">
              <FontAwesomeIcon icon={faCalculator} className="text-white text-xl" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">BMI Calculator</h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-center mb-6">Calculate your Body Mass Index (BMI) to assess your weight status.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Height Input with Unit Selection */}
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Height:</label>
              <div className="flex rounded-md shadow-sm">
                <input type="text" id="height" className="shadow-sm appearance-none border rounded-l-md w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" placeholder="Enter height" value={heightInput} onChange={(e) => setHeightInput(e.target.value)} />
                <select
                  className="ml-2 shadow-sm focus:ring-blue-500 focus:border-blue-500 h-full py-2 pl-3 pr-1 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-r-md"
                  value={heightUnit}
                  onChange={(e) => setHeightUnit(e.target.value)}
                  id="heightUnit"
                >
                  <option value="cm">cm</option>
                  <option value="feet-inches">feet-inches</option>
                </select>
              </div>
            </div>

            {/* Weight Input with Unit Selection */}
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Weight:</label>
              <div className="flex rounded-md shadow-sm">
                <input type="number" id="weight" className="shadow-sm appearance-none border rounded-l-md w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600" placeholder="Enter weight" value={weightInput} onChange={(e) => setWeightInput(e.target.value)} />
                <select
                  className="ml-2 shadow-sm focus:ring-blue-500 focus:border-blue-500 h-full py-2 pl-3 pr-1 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-r-md"
                  value={weightUnit}
                  onChange={(e) => setWeightUnit(e.target.value)}
                  id="weightUnit"
                >
                  <option value="kg">kg</option>
                  <option value="pounds">pounds</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={calculateBMI}
              className={`bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-10 rounded-2xl focus:outline-none focus:shadow-outline focus:ring-2 focus:ring-purple-500 transition-all duration-200 transform hover:scale-105 active:opacity-90 ${isCalculatingBMI ? 'opacity-75 cursor-wait' : ''}`}
              disabled={isCalculatingBMI}
            >
              {isCalculatingBMI ? 'Calculating...' : 'Calculate BMI'}
            </button>
          </div>

          {bmiResult && (
            <div className="mt-8 p-8 bg-gray-100 dark:bg-gray-900 rounded-2xl text-center transition-opacity duration-500 ease-in-out opacity-100 shadow-md">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300 ease-in-out">Your BMI: <span className={`text-blue-500 font-bold text-2xl transition-colors duration-300 ease-in-out ${bmiCategory ? getBMICategoryTextColorClass(bmiCategory) : ''}`}>{bmiResult}</span></h4>
              <p className="text-gray-700 dark:text-gray-300 mt-2 transition-colors duration-300 ease-in-out">Category: <span className="font-semibold text-lg">{bmiCategory}</span></p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 transition-colors duration-300 ease-in-out">{bmiRecommendation}</p>
            </div>
          )}
        </section>
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

// Helper function to get Tailwind CSS text color class based on BMI category
const getBMICategoryTextColorClass = (category) => {
  switch (category) {
    case 'Underweight': return 'text-yellow-500';
    case 'Normal weight': return 'text-green-500';
    case 'Overweight': return 'text-orange-500';
    case 'Obese': return 'text-red-500';
    default: return 'text-blue-500'; // Default color
  }
};


export default CalorieTrackerPage;