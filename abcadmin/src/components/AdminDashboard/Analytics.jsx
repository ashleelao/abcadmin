import React from 'react';

const Analytics = ({ revenueData, staffData }) => {
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.total_revenue, 0);
  const manilaRevenue = revenueData
    .filter(item => item.clinic_id === 'C_MANILA')
    .reduce((sum, item) => sum + item.total_revenue, 0);
  const cdoRevenue = revenueData
    .filter(item => item.clinic_id === 'C_CDO')
    .reduce((sum, item) => sum + item.total_revenue, 0);
  
  const totalDoctors = staffData.filter(s => s.role === 'Doctor').length;
  const totalSecretaries = staffData.filter(s => s.role === 'Secretary').length;

  return (
    <div className="analytics">
      <div className="summary-cards">
        <div className="summary-card">
          <div className="summary-number">₱{totalRevenue.toLocaleString()}</div>
          <div className="summary-label">Total Revenue</div>
        </div>
        <div className="summary-card">
          <div className="summary-number">{totalDoctors}</div>
          <div className="summary-label">Active Doctors</div>
        </div>
        <div className="summary-card">
          <div className="summary-number">{totalSecretaries}</div>
          <div className="summary-label">Active Secretaries</div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Clinic Revenue Comparison</h3>
        <div className="clinic-comparison">
          <div className="clinic-revenue">
            <div className="clinic-name">Manila Clinic</div>
            <div className="clinic-amount">₱{manilaRevenue.toLocaleString()}</div>
          </div>
          <div className="clinic-revenue">
            <div className="clinic-name">Cagayan de Oro</div>
            <div className="clinic-amount">₱{cdoRevenue.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <div className="section">
        <h3 className="section-title">Recent Revenue</h3>
        <div className="revenue-list">
          {revenueData.map((item) => (
            <div key={`${item.doctor_name}-${item.computation_date}`} className="revenue-card">
              <span className="doctor-name">{item.doctor_name}</span>
              <span className="revenue-amount">₱{item.total_revenue.toLocaleString()}</span>
              <span className="revenue-date">{item.computation_date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
