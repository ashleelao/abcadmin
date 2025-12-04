import React from 'react';

const RevenueReports = ({ onGenerateReport }) => {
  return (
    <div className="revenue-reports">
      <div className="section-header">
        <h3 className="section-title">Revenue Reports</h3>
        <button className="add-button" onClick={onGenerateReport}>
          Generate Report
        </button>
      </div>

      <p className="section-description">
        Generate detailed revenue reports for specific clinics and date ranges
      </p>
    </div>
  );
};

export default RevenueReports;