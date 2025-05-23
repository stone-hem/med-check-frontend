// src/components/Layout.js
import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';
import SuccessMessage from './common/SuccessMessage';

function Layout() {
  const [successMessage, setSuccessMessage] = useState('');

  const handleSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Navigation />
        <main className="flex-1 p-6">
          {successMessage && <SuccessMessage message={successMessage} />}
          <Outlet context={{ handleSuccess }} />
        </main>
      </div>
    </div>
  );
}

export default Layout;