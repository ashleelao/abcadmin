import { useState, useEffect, useCallback } from 'react';
import { revenueAPI } from '../services/api';

export const useRevenue = () => {
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRevenueData = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const response = await revenueAPI.getRevenueData(filters);
      
      if (response.success) {
        setRevenueData(response.data);
      } else {
        setError(response.message || 'Failed to fetch revenue data');
      }
    } catch (err) {
      setError(err.message || 'Network error');
      // Fallback to localStorage if API fails (for demo)
      const savedRevenue = localStorage.getItem('adminRevenueData');
      if (savedRevenue) {
        setRevenueData(JSON.parse(savedRevenue));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRevenueData();
  }, [fetchRevenueData]);

  const generateReport = async (reportData) => {
    try {
      const response = await revenueAPI.generateReport(reportData);
      if (response.success) {
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const getClinicComparison = async () => {
    try {
      const response = await revenueAPI.getClinicComparison();
      if (response.success) {
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  return {
    revenueData,
    loading,
    error,
    fetchRevenueData,
    generateReport,
    getClinicComparison
  };
};