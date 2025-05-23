// src/components/mappings/MappingForm.js
import React from 'react';
import { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import useForm from '../../hooks/useForm';
import ErrorMessage from '../common/ErrorMessage';

function MappingForm({ onSuccess }) {
  const [symptoms, setSymptoms] = useState([]);
  const [conditions, setConditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [symptomsData, conditionsData] = await Promise.all([
          apiService.getSymptoms(),
          apiService.getConditions()
        ]);
        setSymptoms(symptomsData);
        setConditions(conditionsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm(
    { symptom_id: '', condition_id: '', confidence_score: '' },
    async (data) => {
      const payload = {
        symptom_id: parseInt(data.symptom_id),
        condition_id: parseInt(data.condition_id),
        confidence_score: parseFloat(data.confidence_score),
      };
      await apiService.createMapping(payload);
      onSuccess('Mapping created successfully!');
    }
  );

  if (loading) return null;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Create Symptom-Condition Mapping</h3>
      </div>
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.submit && <ErrorMessage error={errors.submit} />}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Symptom</label>
            <select
              name="symptom_id"
              value={values.symptom_id}
              onChange={(e) => handleChange('symptom_id', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select a symptom</option>
              {symptoms.map((symptom) => (
                <option key={symptom.id} value={symptom.id}>
                  {symptom.name} - {symptom.description}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Condition</label>
            <select
              name="condition_id"
              value={values.condition_id}
              onChange={(e) => handleChange('condition_id', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select a condition</option>
              {conditions.map((condition) => (
                <option key={condition.id} value={condition.id}>
                  {condition.name} ({condition.icd_code})
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confidence Score (0.0 - 1.0)
            </label>
            <input
              type="number"
              name="confidence_score"
              step="0.01"
              min="0"
              max="1"
              value={values.confidence_score}
              onChange={(e) => handleChange('confidence_score', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.85"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Mapping'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MappingForm;