// src/components/patients/PatientList.js
import React, { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import apiService from '../../services/apiService';
import ErrorMessage from '../common/ErrorMessage';

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await apiService.getPatients();
        setPatients(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) return null;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Patient Records</h3>
      </div>
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {patients.map((patient) => (
            <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <User className="h-8 w-8 text-gray-400 mr-3" />
                <div>
                  <h4 className="font-medium text-gray-900">
                    {patient.first_name} {patient.last_name}
                  </h4>
                  <p className="text-sm text-gray-600">{patient.email}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">DOB:</span> {patient.date_of_birth}</p>
                <p><span className="font-medium">Gender:</span> {patient.gender}</p>
                <p><span className="font-medium">Blood Group:</span> {patient.blood_group}</p>
                <p><span className="font-medium">Contact:</span> {patient.contact_number}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PatientList;