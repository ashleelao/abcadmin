import React from 'react';

const StaffManagement = ({
  activeStaffData,
  inactiveStaffCount,
  isInactiveView = false,
  onAddStaff,
  onEditStaff,
  onSoftDeleteStaff,
  onRestoreStaff,
  onPermanentDelete
}) => {
  const totalDoctors = activeStaffData.filter(s => s.role === 'Doctor').length;
  const totalSecretaries = activeStaffData.filter(s => s.role === 'Secretary').length;

  return (
    <div className="staff-management">
      {!isInactiveView ? (
        <>
          <div className="section-header">
            <h3 className="section-title">Active Staff Management</h3>
            <button className="add-button" onClick={onAddStaff}>
              + Add Staff
            </button>
          </div>

          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">{totalDoctors}</div>
              <div className="stat-label">Doctors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{totalSecretaries}</div>
              <div className="stat-label">Secretaries</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{inactiveStaffCount}</div>
              <div className="stat-label">Inactive</div>
            </div>
          </div>
        </>
      ) : (
        <div className="section-header">
          <h3 className="section-title">Inactive Staff</h3>
          <span className="inactive-count">
            {activeStaffData.length} inactive staff members
          </span>
        </div>
      )}

      <div className="staff-list">
        {activeStaffData.length > 0 ? (
          activeStaffData.map((staff) => (
            <div key={staff.staff_id} className={`staff-card ${!staff.is_active ? 'inactive' : ''}`}>
              <div className="staff-info">
                <div className="staff-header">
                  <h4 className="staff-name">{staff.full_name}</h4>
                  {!staff.is_active && (
                    <span className="inactive-badge">Inactive</span>
                  )}
                </div>
                <div className="staff-role">{staff.role}</div>
                {staff.specialization && (
                  <div className="staff-specialization">{staff.specialization}</div>
                )}
                <div className="staff-contact">{staff.contact_no}</div>
                <div className="staff-email">{staff.email}</div>
                {staff.license_no && (
                  <div className="staff-license">License: {staff.license_no}</div>
                )}
                <div className="staff-hire-date">
                  Hired: {new Date(staff.hire_date).toLocaleDateString()}
                </div>
              </div>
              
              <div className="staff-actions">
                {staff.is_active ? (
                  <>
                    <button 
                      className="action-button edit-button"
                      onClick={() => onEditStaff(staff)}
                    >
                      Edit
                    </button>
                    <button 
                      className="action-button delete-button"
                      onClick={() => onSoftDeleteStaff(staff)}
                    >
                      Deactivate
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      className="action-button restore-button"
                      onClick={() => onRestoreStaff(staff)}
                    >
                      Restore
                    </button>
                    <button 
                      className="action-button permanent-delete-button"
                      onClick={() => onPermanentDelete(staff)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p className="empty-state-text">
              {isInactiveView 
                ? 'No inactive staff members' 
                : 'No active staff members found'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffManagement;