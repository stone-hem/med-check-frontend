// src/pages/Mappings.js
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import MappingForm from '../components/mappings/MappingForm';
import MappingList from '../components/mappings/MappingList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Suspense } from 'react';

function Mappings() {
  const { handleSuccess } = useOutletContext();

  return (
    <div className="space-y-6">
      <Suspense fallback={<LoadingSpinner />}>
        <MappingForm onSuccess={handleSuccess} />
      </Suspense>
      <Suspense fallback={<LoadingSpinner />}>
        <MappingList />
      </Suspense>
    </div>
  );
}

export default Mappings;