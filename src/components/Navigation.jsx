// src/components/Navigation.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Activity, FileText, User, Database,ClipboardList } from 'lucide-react';

function Navigation() {
  const location = useLocation();
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/' },
    { id: 'symptom-checker', label: 'Symptom Checker', icon: Search, path: '/symptom-checker' },
    { id: 'symptoms', label: 'Symptoms', icon: Activity, path: '/symptoms' },
    { id: 'conditions', label: 'Conditions', icon: FileText, path: '/conditions' },
    { id: 'patients', label: 'Patients', icon: User, path: '/patients' },
    { id: 'mappings', label: 'Mappings', icon: Database, path: '/mappings' },
    {
      id: 'recommendations',
      label: 'Recommendations',
      icon: ClipboardList, // Import from lucide-react
      path: '/recommendations'
    }
  ];

  return (
    <nav className="bg-gray-50 w-64 min-h-screen border-r border-gray-200">
      <div className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`w-full flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;