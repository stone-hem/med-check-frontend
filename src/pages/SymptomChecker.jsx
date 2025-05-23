// src/pages/SymptomChecker.js
import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingSpinner from '../components/common/LoadingSpinner'; // Assuming you have this component

function SymptomChecker() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for fetched symptoms
  const [availableSymptoms, setAvailableSymptoms] = useState([]);
  const [fetchingSymptoms, setFetchingSymptoms] = useState(true);
  const [symptomsError, setSymptomsError] = useState(null);

  const [formData, setFormData] = useState({
    symptom_names: [], // Change to an array for multiple select
    age: '',
    gender: '',
    height_cm: '',
    weight_kg: '',
  });

  // Fetch available symptoms on component mount
  useEffect(() => {
    const fetchAllSymptoms = async () => {
      try {
        setFetchingSymptoms(true);
        const data = await apiService.getSymptoms(); // Assuming apiService.getSymptoms() fetches all symptoms
        setAvailableSymptoms(data);
      } catch (err) {
        setSymptomsError("Failed to load symptoms: " + err.message);
      } finally {
        setFetchingSymptoms(false);
      }
    };
    fetchAllSymptoms();
  }, []);

  const handleChange = (e) => {
    const { name, value, options } = e.target;
    if (name === "symptom_names") {
      // For multiple select, get all selected options
      const selectedSymptoms = Array.from(options)
        .filter(option => option.selected)
        .map(option => option.value);
      setFormData(prev => ({ ...prev, [name]: selectedSymptoms }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      symptom_names: formData.symptom_names, // symptom_names is already an array of strings
      ...(formData.age && { age: parseInt(formData.age) }),
      ...(formData.gender && { gender: formData.gender }),
      ...(formData.height_cm && { height_cm: parseFloat(formData.height_cm) }),
      ...(formData.weight_kg && { weight_kg: parseFloat(formData.weight_kg) }),
    };
    
    setLoading(true);
    setError(null);
    try {
      const result = await apiService.checkSymptoms(payload);
      setResults(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Symptom Checker</h3>
          <p className="text-sm text-gray-600 mt-1">Enter symptoms to get possible diagnoses</p>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">
               Select Symptoms (Hold Ctrl/Cmd to select multiple)
             </label>
              {fetchingSymptoms ? (
                <LoadingSpinner />
              ) : symptomsError ? (
                <ErrorMessage error={symptomsError} />
              ) : (
               <select
                 name="symptom_names"
                 multiple
                 value={formData.symptom_names}
                 onChange={handleChange}
                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-48"
                 required
               >
                 {availableSymptoms.map((symptom) => (
                   <option 
                     key={symptom.id} 
                     value={symptom.name}
                     className={formData.symptom_names.includes(symptom.name) ? 'bg-blue-100' : ''}
                   >
                     {symptom.name}
                   </option>
                 ))}
               </select>
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="25"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select</option>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                <input
                  type="number"
                  name="height_cm"
                  value={formData.height_cm}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="170"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  name="weight_kg"
                  value={formData.weight_kg}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="70"
                />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || fetchingSymptoms}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Checking...' : 'Check Symptoms'}
            </button>
          </form>
        </div>
      </div>

      {error && <ErrorMessage error={error} />}
      
      {results && (
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Diagnosis Results</h3>
          </div>
          <div className="p-6">
            {results.recommendations && results.recommendations.length > 0 ? (
              <div className="space-y-4">
                {results.recommendations.map((condition, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium text-gray-900 capitalize">{condition.condition_name}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {condition.reasoning}
                        </span>
                        <span className={`text-sm px-2 py-1 rounded ${
                          condition.likelihood >= 0.8
                            ? 'bg-green-100 text-green-800'
                            : condition.likelihood >= 0.6
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {Math.round(condition.likelihood * 100)}% confidence
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{condition.suggested_actions}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No matching conditions found for the provided symptoms.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SymptomChecker;