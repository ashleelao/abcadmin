const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://your-api-gateway.execute-api.region.amazonaws.com/prod';

const getHeaders = () => {
  const token = localStorage.getItem('adminDashboardToken');
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// Generic fetch wrapper
const fetchAPI = async (endpoint, method = 'GET', data = null) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const options = {
    method,
    headers: getHeaders(),
  };
  
  if (data) {
    options.body = JSON.stringify(data);
  }
  
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Staff API calls
export const staffAPI = {
  getAllStaff: () => fetchAPI('/staff'),
  createStaff: (data) => fetchAPI('/staff', 'POST', data),
  updateStaff: (staffId, data) => fetchAPI(`/staff/${staffId}`, 'PUT', data),
  deactivateStaff: (staffId) => fetchAPI(`/staff/${staffId}/deactivate`, 'PATCH'),
  restoreStaff: (staffId) => fetchAPI(`/staff/${staffId}/restore`, 'PATCH'),
  deleteStaff: (staffId) => fetchAPI(`/staff/${staffId}`, 'DELETE'),
};

// Revenue API calls
export const revenueAPI = {
  getRevenueData: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return fetchAPI(`/revenue${params ? `?${params}` : ''}`);
  },
  generateReport: (data) => fetchAPI('/revenue/report', 'POST', data),
};

// Auth API calls
export const authAPI = {
  login: (email, password) => fetchAPI('/auth/login', 'POST', { email, password }),
  verifyToken: () => fetchAPI('/auth/verify'),
  logout: () => fetchAPI('/auth/logout', 'POST'),
};