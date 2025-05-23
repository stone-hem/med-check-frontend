// src/components/common/ErrorMessage.js
import React from 'react';

function ErrorMessage({ error }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
      <p className="text-red-800">{error}</p>
    </div>
  );
}

export default ErrorMessage;