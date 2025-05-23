// src/components/conditions/ConditionList.js
import React, { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import ErrorMessage from '../common/ErrorMessage';

function ConditionList() {
  const [conditions, setConditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConditions = async () => {
      try {
        const data = await apiService.getConditions();
        setConditions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchConditions();
  }, []);

  if (loading) return null; // Suspense will handle loading
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Medical Conditions</h3>
      </div>
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {conditions.map((condition) => (
            <div key={condition.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900 capitalize">{condition.name}</h4>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{condition.icd_code}</span>
              </div>
              <p className="text-sm text-gray-600">{condition.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ConditionList;