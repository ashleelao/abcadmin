import React from 'react';

const StaffModal = ({
  isOpen,
  onClose,
  staffForm,
  setStaffForm,
  editingStaff,
  onSave,
  mockDoctors
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">
            {editingStaff ? 'Edit Staff Profile' : 'Create Staff Profile'}
          </h3>
          <button className="close-button" onClick={onClose}>
            Close
          </button>
        </div>
        
        <div className="modal-content">
          <label className="modal-label">Role *</label>
          <select
            className="modal-select"
            value={staffForm.role}
            onChange={(e) => setStaffForm({...staffForm, role: e.target.value})}
          >
            <option value="Doctor">Doctor</option>
            <option value="Secretary">Secretary</option>
          </select>

          <label className="modal-label">Full Name *</label>
          <input
            className="modal-input"
            type="text"
            value={staffForm.full_name}
            onChange={(e) => setStaffForm({...staffForm, full_name: e.target.value})}
            placeholder="Enter full name"
          />

          <label className="modal-label">Contact Number *</label>
          <input
            className="modal-input"
            type="text"
            value={staffForm.contact_no}
            onChange={(e) => setStaffForm({...staffForm, contact_no: e.target.value})}
            placeholder="+63-XXX-XXX-XXXX"
          />

          <label className="modal-label">Email *</label>
          <input
            className="modal-input"
            type="email"
            value={staffForm.email}
            onChange={(e) => setStaffForm({...staffForm, email: e.target.value})}
            placeholder="email@abcclinics.ph"
            autoCapitalize="none"
          />

          {staffForm.role === 'Doctor' && (
            <>
              <label className="modal-label">Specialization *</label>
              <input
                className="modal-input"
                type="text"
                value={staffForm.specialization}
                onChange={(e) => setStaffForm({...staffForm, specialization: e.target.value})}
                placeholder="e.g., Cardiology, Pediatrics"
              />

              <label className="modal-label">License Number *</label>
              <input
                className="modal-input"
                type="text"
                value={staffForm.license_no}
                onChange={(e) => setStaffForm({...staffForm, license_no: e.target.value})}
                placeholder="e.g., PH-CRD-2018-001"
              />
            </>
          )}

          {staffForm.role === 'Secretary' && (
            <>
              <label className="modal-label">Assigned Doctor</label>
              <select
                className="modal-select"
                value={staffForm.assigned_doctor_id}
                onChange={(e) => setStaffForm({...staffForm, assigned_doctor_id: e.target.value})}
              >
                <option value="">Select Doctor</option>
                {mockDoctors.map(doctor => (
                  <option key={doctor.staff_id} value={doctor.staff_id}>
                    {doctor.full_name}
                  </option>
                ))}
              </select>
            </>
          )}

          <button className="submit-button" onClick={onSave}>
            {editingStaff ? 'Update Staff Profile' : 'Create Staff Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffModal;