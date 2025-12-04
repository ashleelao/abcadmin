import React from 'react';

const ReportModal = ({
  isOpen,
  onClose,
  reportFilters,
  setReportFilters,
  onGenerate
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Generate Revenue Report</h3>
          <button className="close-button" onClick={onClose}>
            Close
          </button>
        </div>
        
        <div className="modal-content">
          <label className="modal-label">Clinic *</label>
          <select
            className="modal-select"
            value={reportFilters.clinic_id}
            onChange={(e) => setReportFilters({...reportFilters, clinic_id: e.target.value})}
          >
            <option value="C_MANILA">Manila Clinic</option>
            <option value="C_CDO">Cagayan de Oro Clinic</option>
          </select>

          <label className="modal-label">Start Date *</label>
          <input
            className="modal-input"
            type="date"
            value={reportFilters.start_date}
            onChange={(e) => setReportFilters({...reportFilters, start_date: e.target.value})}
          />

          <label className="modal-label">End Date *</label>
          <input
            className="modal-input"
            type="date"
            value={reportFilters.end_date}
            onChange={(e) => setReportFilters({...reportFilters, end_date: e.target.value})}
          />

          <button className="submit-button" onClick={onGenerate}>
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;