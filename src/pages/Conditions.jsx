// src/pages/Conditions.js
import React from 'react';
import { useOutletContext } from 'react-router-dom';
import ConditionForm from '../components/conditions/ConditionForm';
import ConditionList from '../components/conditions/ConditionList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Suspense } from 'react';

function Conditions() {
  const { handleSuccess } = useOutletContext();

  return (
    <div className="space-y-6">
      <ConditionForm onSuccess={handleSuccess} />
      <Suspense fallback={<LoadingSpinner />}>
        <ConditionList />
      </Suspense>
    </div>
  );
}

export default Conditions;