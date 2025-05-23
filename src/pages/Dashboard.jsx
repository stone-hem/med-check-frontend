// src/pages/Dashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, FileText, User, Search, Plus } from 'lucide-react';

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-lg text-white p-6">
        <h2 className="text-2xl font-bold mb-2">Welcome to MedCheck Pro</h2>
        <p className="text-blue-100">Comprehensive medical symptom checking and patient management system</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center">
            <Activity className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Symptoms</h3>
              <p className="text-sm text-gray-600">Manage symptom database</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Conditions</h3>
              <p className="text-sm text-gray-600">Medical condition records</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center">
            <User className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Patients</h3>
              <p className="text-sm text-gray-600">Patient management</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <div className="flex items-center">
            <Search className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Checker</h3>
              <p className="text-sm text-gray-600">Symptom diagnosis tool</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link 
            to="/symptoms" 
            className="flex items-center justify-center px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Symptom
          </Link>
          <Link 
            to="/conditions" 
            className="flex items-center justify-center px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Condition
          </Link>
          <Link 
            to="/patients" 
            className="flex items-center justify-center px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Patient
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;