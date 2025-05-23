// src/components/recommendations/RecommendationSystem.js
import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingSpinner from '../components/common/LoadingSpinner'; // Assuming you have this com

function RecommendationSystem() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [recommendationType, setRecommendationType] = useState('content-based');
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [topN, setTopN] = useState(2);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await apiService.getPatients();
        setPatients(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchPatients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPatient) {
      setError('Please select a patient');
      return;
    }

    setLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const endpoint = recommendationType === 'content-based' 
        ? '/recommendations/content-based/' 
        : '/recommendations/collaborative/';
      
      const payload = {
        patient_id: parseInt(selectedPatient),
        top_n: parseInt(topN)
      };

      const result = await apiService.request(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      setRecommendations(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch recommendations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Patient Recommendations</h3>
        <p className="text-sm text-gray-600 mt-1">
          Get personalized recommendations based on patient history and symptoms
        </p>
      </div>
      
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <ErrorMessage error={error} />}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Patient
              </label>
              <select
                value={selectedPatient}
                onChange={(e) => setSelectedPatient(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select a patient</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.first_name} {patient.last_name} (ID: {patient.id})
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Recommendation Type
              </label>
              <div className="flex space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-600"
                    name="recommendationType"
                    value="content-based"
                    checked={recommendationType === 'content-based'}
                    onChange={() => setRecommendationType('content-based')}
                  />
                  <span className="ml-2">Content-Based</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-blue-600"
                    name="recommendationType"
                    value="collaborative"
                    checked={recommendationType === 'collaborative'}
                    onChange={() => setRecommendationType('collaborative')}
                  />
                  <span className="ml-2">Collaborative</span>
                </label>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Recommendations (Top N)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={topN}
              onChange={(e) => setTopN(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating...' : 'Generate Recommendations'}
          </button>
        </form>
        
        {loading && <LoadingSpinner />}
        
        {recommendations && (
          <div className="mt-8">
            <h4 className="text-lg font-medium text-gray-900 mb-4">
              {recommendationType === 'content-based' 
                ? 'Content-Based Recommendations' 
                : 'Collaborative Recommendations'}
            </h4>
            
            {recommendations.detail ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <p className="text-yellow-800">{recommendations.detail}</p>
              </div>
            ) : recommendations.recommendations?.length > 0 ? (
              <div className="space-y-4">
                {recommendations.recommendations.map((rec, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="font-medium text-gray-900 capitalize">
                        {rec.condition_name || 'Recommendation'}
                      </h5>
                      {rec.likelihood && (
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rec.likelihood >= 0.7 ? 'bg-green-100 text-green-800' :
                          rec.likelihood >= 0.4 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {Math.round(rec.likelihood * 100)}% likelihood
                        </span>
                      )}
                    </div>
                    
                    {rec.reasoning && (
                      <p className="text-sm text-gray-600 mb-3">
                        <span className="font-medium">Reasoning:</span> {rec.reasoning}
                      </p>
                    )}
                    
                    {rec.suggested_actions?.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-1">Suggested Actions:</p>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                          {rec.suggested_actions.map((action, i) => (
                            <li key={i}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <p className="text-gray-600">No recommendations available for this patient.</p>
              </div>
            )}
            
            {recommendations.message && (
              <div className="mt-4 text-sm text-gray-500">
                {recommendations.message}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecommendationSystem;