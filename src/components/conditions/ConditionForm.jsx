// src/components/conditions/ConditionForm.js
import React from 'react';
import apiService from '../../services/apiService';
import useForm from '../../hooks/useForm';
import ErrorMessage from '../common/ErrorMessage';

function ConditionForm({ onSuccess }) {
  const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm(
    { name: '', icd_code: '', description: '' },
    async (data) => {
      await apiService.createCondition(data);
      onSuccess('Condition created successfully!');
    }
  );

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Add New Condition</h3>
      </div>
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.submit && <ErrorMessage error={errors.submit} />}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Condition Name
              </label>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., common cold, influenza"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ICD Code
              </label>
              <input
                type="text"
                name="icd_code"
                value={values.icd_code}
                onChange={(e) => handleChange('icd_code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., J00, J10"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={values.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Describe the condition..."
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Condition'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ConditionForm;