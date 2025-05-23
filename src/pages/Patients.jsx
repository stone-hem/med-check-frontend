// src/pages/Patients.js
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import PatientForm from '../components/patients/PatientForm';
import PatientList from '../components/patients/PatientList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Suspense } from 'react';

function Patients() {
  const { handleSuccess } = useOutletContext();

  return (
    <div className="space-y-6">
      <PatientForm onSuccess={handleSuccess} />
      <Suspense fallback={<LoadingSpinner />}>
        <PatientList />
      </Suspense>
    </div>
  );
}

export default Patients;