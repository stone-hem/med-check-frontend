// src/components/mappings/MappingList.js
import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import apiService from '../../services/apiService';
import ErrorMessage from '../common/ErrorMessage';

function MappingList() {
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMappings = async () => {
      try {
        const data = await apiService.getMappings();
        setMappings(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMappings();
  }, []);

  if (loading) return null;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Symptom-Condition Mappings</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {mappings.map((mapping) => (
            <div key={mapping.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-50 px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-blue-800">
                        Symptom: {mapping.symptom_name || `ID: ${mapping.symptom_id}`}
                      </span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                    <div className="bg-green-50 px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-green-800">
                        Condition: {mapping.condition_name || `ID: ${mapping.condition_id}`}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ml-4">
                  <span className={`text-sm px-2 py-1 rounded ${
                    mapping.confidence_score >= 0.8 
                      ? 'bg-green-100 text-green-800' 
                      : mapping.confidence_score >= 0.6 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {Math.round(mapping.confidence_score * 100)}% confidence
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MappingList;