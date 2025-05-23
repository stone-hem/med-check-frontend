// src/services/apiService.js
const BASE_URL = 'http://localhost:8000/api/v1';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }

  getSymptoms() {
    return this.request('/symptoms/');
  }

  createSymptom(data) {
    return this.request('/symptoms/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  getConditions() {
    return this.request('/conditions/');
  }

  createCondition(data) {
    return this.request('/conditions/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  checkSymptoms(data) {
    return this.request('/check-symptoms/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  getPatients() {
    return this.request('/patients/');
  }

  createPatient(data) {
    return this.request('/patients/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  getMappings(params = {}) {
    const searchParams = new URLSearchParams(params);
    return this.request(`/mappings/?${searchParams}`);
  }

  createMapping(data) {
    return this.request('/mappings/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  addTrainingData(data) {
    return this.request('/add-training-data/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export default new ApiService();