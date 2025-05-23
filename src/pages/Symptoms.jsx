// src/pages/Symptoms.js
import React, { Suspense, useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import SymptomForm from '../components/symptoms/SymptomForm';
import SymptomList from '../components/symptoms/SymptomList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import apiService from '../services/apiService'; // Make sure to import apiService

function Symptoms() {
  const { handleSuccess } = useOutletContext();
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSymptoms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getSymptoms();
      setSymptoms(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSymptoms();
  }, [fetchSymptoms]);

  // This function will be called from SymptomForm on successful submission
  const handleSymptomFormSuccess = () => {
    handleSuccess("Symptom added successfully!");
    fetchSymptoms(); // Refresh the list of symptoms
  };

  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="space-y-6">
      <SymptomForm symptoms={symptoms} onSuccess={handleSymptomFormSuccess} />
      <Suspense fallback={<LoadingSpinner />}>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <SymptomList symptoms={symptoms} />
        )}
      </Suspense>
    </div>
  );
}

export default Symptoms;