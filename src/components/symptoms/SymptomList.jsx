// src/components/symptoms/SymptomList.js
import React from 'react';
import { ChevronRight } from 'lucide-react';

// SymptomList now receives 'symptoms' as a prop
function SymptomList({ symptoms }) {
  // No need for local loading, error, or useEffect for fetching

  if (!symptoms || symptoms.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 text-center text-gray-600">
        No symptoms found. Add one using the form above!
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">All Symptoms</h3>
      </div>
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {symptoms.map((symptom) => (
            <div key={symptom.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h4 className="font-medium text-gray-900 capitalize">{symptom.name}</h4>
              <p className="text-sm text-gray-600 mt-1">{symptom.description}</p>
              <div className="flex justify-between items-center mt-3">
                <span className="text-xs text-gray-500">ID: {symptom.id}</span>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SymptomList;