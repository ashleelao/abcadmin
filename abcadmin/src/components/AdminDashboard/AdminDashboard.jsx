import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import Analytics from './Analytics';
import StaffManagement from './StaffManagement';
import RevenueReports from './RevenueReports';
import StaffModal from './Modals/StaffModal';
import ReportModal from './Modals/ReportModal';
import './AdminDashboard.css';

const mockDoctors = [
  { staff_id: 'DOC_MNL_01', full_name: 'Dr. Jose Mercado', specialization: 'Cardiology' },
  { staff_id: 'DOC_MNL_02', full_name: 'Dr. Irene Reyes', specialization: 'Internal Medicine' }
];

const initialRevenueData = [
  { clinic_id: 'C_MANILA', doctor_name: 'Dr. Jose Mercado', total_revenue: 4000, computation_date: '2025-11-17' },
  { clinic_id: 'C_MANILA', doctor_name: 'Dr. Irene Reyes', total_revenue: 3200, computation_date: '2025-11-17' },
  { clinic_id: 'C_CDO', doctor_name: 'Dr. Maria Cruz', total_revenue: 2800, computation_date: '2025-11-17' }
];

const initialStaffData = [
  {
    staff_id: 'DOC_MNL_01',
    full_name: 'Dr. Jose Mercado',
    role: 'Doctor',
    contact_no: '+63-917-800-0101',
    email: 'j.mercado@abcclinics.ph',
    specialization: 'Cardiology',
    license_no: 'PH-CRD-2018-001',
    hire_date: '2018-05-20',
    is_active: true
  },
  {
    staff_id: 'SEC_MNL_01',
    full_name: 'Rodel Dela Cruz',
    role: 'Secretary',
    contact_no: '+63-917-800-0301',
    email: 'rodel.dc@abcclinics.ph',
    assigned_doctor_id: 'DOC_MNL_01',
    hire_date: '2021-02-11',
    is_active: true
  },
  {
    staff_id: 'DOC_MNL_02',
    full_name: 'Dr. Irene Reyes',
    role: 'Doctor',
    contact_no: '+63-917-800-0102',
    email: 'i.reyes@abcclinics.ph',
    specialization: 'Internal Medicine',
    license_no: 'PH-IMD-2019-002',
    hire_date: '2019-08-15',
    is_active: true
  }
];

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [revenueData, setRevenueData] = useState(initialRevenueData);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [staffForm, setStaffForm] = useState({
    role: 'Doctor',
    full_name: '',
    contact_no: '',
    email: '',
    specialization: '',
    license_no: '',
    assigned_doctor_id: ''
  });
  const [reportFilters, setReportFilters] = useState({
    clinic_id: 'C_MANILA',
    start_date: '',
    end_date: ''
  });
  const [staffData, setStaffData] = useState(initialStaffData);

  useEffect(() => {
    const savedStaff = localStorage.getItem('adminStaffData');
    const savedRevenue = localStorage.getItem('adminRevenueData');
    
    if (savedStaff) {
      setStaffData(JSON.parse(savedStaff));
    }
    if (savedRevenue) {
      setRevenueData(JSON.parse(savedRevenue));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('adminStaffData', JSON.stringify(staffData));
  }, [staffData]);

  useEffect(() => {
    localStorage.setItem('adminRevenueData', JSON.stringify(revenueData));
  }, [revenueData]);

  const generateStaffId = (role) => {
    const prefix = role === 'Doctor' ? 'DOC' : 'SEC';
    const clinicCode = 'MNL';
    const existingIds = staffData
      .filter(staff => staff.staff_id.startsWith(prefix))
      .map(staff => parseInt(staff.staff_id.replace(prefix + '_' + clinicCode + '_', '')));
    const nextNumber = existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;
    return `${prefix}_${clinicCode}_${nextNumber.toString().padStart(2, '0')}`;
  };

  const handleSaveStaff = () => {
    if (!staffForm.full_name.trim() || !staffForm.contact_no.trim() || !staffForm.email.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingStaff) {
      const updatedStaffData = staffData.map(staff =>
        staff.staff_id === editingStaff.staff_id
          ? { ...staff, ...staffForm }
          : staff
      );
      setStaffData(updatedStaffData);
      alert('Staff profile updated successfully');
    } else {
      const newStaff = {
        ...staffForm,
        staff_id: generateStaffId(staffForm.role),
        hire_date: new Date().toISOString().split('T')[0],
        is_active: true
      };
      setStaffData([...staffData, newStaff]);
      alert('Staff profile created successfully');
    }

    setShowStaffModal(false);
    setEditingStaff(null);
    resetStaffForm();
  };

  const handleEditStaff = (staff) => {
    setEditingStaff(staff);
    setStaffForm({
      role: staff.role,
      full_name: staff.full_name,
      contact_no: staff.contact_no,
      email: staff.email,
      specialization: staff.specialization || '',
      license_no: staff.license_no || '',
      assigned_doctor_id: staff.assigned_doctor_id || ''
    });
    setShowStaffModal(true);
  };

  const handleSoftDeleteStaff = (staff) => {
    if (window.confirm(`Are you sure you want to deactivate ${staff.full_name}?`)) {
      const updatedStaffData = staffData.map(s =>
        s.staff_id === staff.staff_id
          ? { ...s, is_active: false }
          : s
      );
      setStaffData(updatedStaffData);
      alert(`${staff.full_name} has been deactivated`);
    }
  };

  const handleRestoreStaff = (staff) => {
    const updatedStaffData = staffData.map(s =>
      s.staff_id === staff.staff_id
        ? { ...s, is_active: true }
        : s
    );
    setStaffData(updatedStaffData);
    alert(`${staff.full_name} has been restored`);
  };

  const handlePermanentDelete = (staff) => {
    if (window.confirm(`WARNING: This will permanently delete ${staff.full_name} from the system. This action cannot be undone.`)) {
      const updatedStaffData = staffData.filter(s => s.staff_id !== staff.staff_id);
      setStaffData(updatedStaffData);
      alert(`${staff.full_name} has been permanently deleted`);
    }
  };

  const resetStaffForm = () => {
    setStaffForm({
      role: 'Doctor',
      full_name: '',
      contact_no: '',
      email: '',
      specialization: '',
      license_no: '',
      assigned_doctor_id: ''
    });
  };

  const openCreateStaffModal = () => {
    setEditingStaff(null);
    resetStaffForm();
    setShowStaffModal(true);
  };

  const generateReport = () => {
    alert('Revenue report generated successfully');
    setShowReportModal(false);
  };

  const activeStaffData = staffData.filter(staff => staff.is_active);
  const inactiveStaffData = staffData.filter(staff => !staff.is_active);

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="header-title">Administrator Dashboard</h1>
          <p className="header-subtitle">System Overview</p>
        </div>
        <button className="logout-button" onClick={logout}>
          Logout
        </button>
      </header>

      <div className="tab-container">
        <button
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Analytics
        </button>
        <button
          className={`tab ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
        <button
          className={`tab ${activeTab === 'staff' ? 'active' : ''}`}
          onClick={() => setActiveTab('staff')}
        >
          Staff
        </button>
        <button
          className={`tab ${activeTab === 'inactive' ? 'active' : ''}`}
          onClick={() => setActiveTab('inactive')}
        >
          Inactive Staff
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'dashboard' && (
          <Analytics 
            revenueData={revenueData}
            staffData={activeStaffData}
          />
        )}

        {activeTab === 'reports' && (
          <RevenueReports 
            onGenerateReport={() => setShowReportModal(true)}
          />
        )}

        {activeTab === 'staff' && (
          <StaffManagement
            activeStaffData={activeStaffData}
            inactiveStaffCount={inactiveStaffData.length}
            onAddStaff={openCreateStaffModal}
            onEditStaff={handleEditStaff}
            onSoftDeleteStaff={handleSoftDeleteStaff}
          />
        )}

        {activeTab === 'inactive' && (
          <StaffManagement
            activeStaffData={inactiveStaffData}
            isInactiveView={true}
            onRestoreStaff={handleRestoreStaff}
            onPermanentDelete={handlePermanentDelete}
          />
        )}
      </div>

      <StaffModal
        isOpen={showStaffModal}
        onClose={() => {
          setShowStaffModal(false);
          setEditingStaff(null);
          resetStaffForm();
        }}
        staffForm={staffForm}
        setStaffForm={setStaffForm}
        editingStaff={editingStaff}
        onSave={handleSaveStaff}
        mockDoctors={mockDoctors}
      />

      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        reportFilters={reportFilters}
        setReportFilters={setReportFilters}
        onGenerate={generateReport}
      />
    </div>
  );
};

export default AdminDashboard;
