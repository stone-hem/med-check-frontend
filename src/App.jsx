// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SymptomChecker from './pages/SymptomChecker';
import Symptoms from './pages/Symptoms';
import Conditions from './pages/Conditions';
import Patients from './pages/Patients';
import Mappings from './pages/Mappings';
import RecommendationSystem from './pages/RecommendationSystem';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="symptom-checker" element={<SymptomChecker />} />
          <Route path="symptoms" element={<Symptoms />} />
          <Route path="conditions" element={<Conditions />} />
          <Route path="patients" element={<Patients />} />
          <Route path="mappings" element={<Mappings />} />
          <Route path="recommendations" element={<RecommendationSystem />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
