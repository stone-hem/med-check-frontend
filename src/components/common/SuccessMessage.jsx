// src/components/common/SuccessMessage.js
import React from 'react';

function SuccessMessage({ message }) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-4">
      <p className="text-green-800">{message}</p>
    </div>
  );
}

export default SuccessMessage;