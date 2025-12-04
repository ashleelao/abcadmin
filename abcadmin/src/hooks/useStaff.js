import { useState, useEffect, useCallback } from 'react';
import { staffAPI } from '../services/api';

export const useStaff = () => {
  const [staffData, setStaffData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStaff = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await staffAPI.getAllStaff();
      
      if (response.success) {
        setStaffData(response.data);
      } else {
        setError(response.message || 'Failed to fetch staff data');
      }
    } catch (err) {
      setError(err.message || 'Network error');
      // Fallback to localStorage if API fails (for demo)
      const savedStaff = localStorage.getItem('adminStaffData');
      if (savedStaff) {
        setStaffData(JSON.parse(savedStaff));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);

  const createStaff = async (staffData) => {
    try {
      const response = await staffAPI.createStaff(staffData);
      if (response.success) {
        await fetchStaff(); // Refresh list
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const updateStaff = async (staffId, updates) => {
    try {
      const response = await staffAPI.updateStaff(staffId, updates);
      if (response.success) {
        await fetchStaff(); // Refresh list
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const deactivateStaff = async (staffId) => {
    try {
      const response = await staffAPI.deactivateStaff(staffId);
      if (response.success) {
        await fetchStaff(); // Refresh list
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const restoreStaff = async (staffId) => {
    try {
      const response = await staffAPI.restoreStaff(staffId);
      if (response.success) {
        await fetchStaff(); // Refresh list
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const deleteStaff = async (staffId) => {
    try {
      const response = await staffAPI.deleteStaff(staffId);
      if (response.success) {
        await fetchStaff(); // Refresh list
        return { success: true };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  return {
    staffData,
    loading,
    error,
    fetchStaff,
    createStaff,
    updateStaff,
    deactivateStaff,
    restoreStaff,
    deleteStaff
  };
};