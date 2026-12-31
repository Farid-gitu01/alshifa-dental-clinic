import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useClinicData } from '../../context/ClinicDataContext.jsx';
import { ADMIN_MODULES } from '../../data/permissions.js';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { getTodayISO, isExpired, isExpiringSoon } from '../../utils/portalUtils.js';

import PatientsModule from '../portal/modules/PatientsModule.jsx';
import AppointmentsModule from '../portal/modules/AppointmentsModule.jsx';
import WhatsAppModule from '../portal/modules/WhatsAppModule.jsx';
import DoctorsModule from '../portal/modules/DoctorsModule.jsx';
import TreatmentRecordsModule from '../portal/modules/TreatmentRecordsModule.jsx';
import BillingModule from '../portal/modules/BillingModule.jsx';
import FollowUpsModule from '../portal/modules/FollowUpsModule.jsx';
import ReportsModule from '../portal/modules/ReportsModule.jsx';
import ReceptionistsModule from '../portal/modules/ReceptionistsModule.jsx';
import InventoryModule from '../portal/modules/InventoryModule.jsx';
import StaffRolesModule from '../portal/modules/StaffRolesModule.jsx';
import BackupSecurityModule from '../portal/modules/BackupSecurityModule.jsx';

export default function AdminDashboard() {
  const { module: routeModule } = useParams();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const data = useClinicData();
  const { state } = data;

  const activeKey = ADMIN_MODULES.some((m) => m.key === routeModule) ? routeModule : 'patients';
  const activeMeta = ADMIN_MODULES.find((m) => m.key === activeKey);

  const today = getTodayISO();
  const lowStock = state.inventory.filter((i) => i.quantity <= i.minStock).length;
  const expiring = state.inventory.filter((i) => isExpiringSoon(i.expiryDate) || isExpired(i.expiryDate)).length;
  const todayApts = state.appointments.filter((a) => a.date === today).length;
  const pendingFollowUps = state.followUps.filter((f) => f.status !== 'Completed').length;

  const notifications = [
    todayApts > 0 ? `${todayApts} appointment(s) scheduled today.` : null,
    pendingFollowUps > 0 ? `${pendingFollowUps} follow-up(s) pending or upcoming.` : null,
    lowStock > 0 ? `${lowStock} inventory item(s) at or below low-stock threshold.` : null,
    expiring > 0 ? `${expiring} inventory item(s) expiring soon or expired.` : null,
  ].filter(Boolean);

  const handleSelect = (key) => navigate(`/admin/dashboard/${key}`);
  const handleLogout = () => {
    logout();
    navigate('/portal/login', { replace: true });
  };

  let view = null;
  switch (activeKey) {
    case 'patients':
      view = (
        <PatientsModule
          role="admin"
          currentUser={currentUser}
          patients={state.patients}
          doctors={state.doctors}
          onAddPatient={data.addPatient}
          onUpdatePatient={data.updatePatient}
        />
      );
      break;
    case 'appointments':
      view = (
        <AppointmentsModule
          role="admin"
          currentUser={currentUser}
          appointments={state.appointments}
          patients={state.patients}
          doctors={state.doctors}
          onAddAppointment={data.addAppointment}
          onUpdateAppointment={data.updateAppointment}
        />
      );
      break;
    case 'whatsapp':
      view = (
        <WhatsAppModule
          appointments={state.appointments}
          patients={state.patients}
          doctors={state.doctors}
        />
      );
      break;
    case 'doctors':
      view = (
        <DoctorsModule
          currentUser={currentUser}
          doctors={state.doctors}
          onAddDoctor={data.addDoctor}
          onUpdateDoctor={data.updateDoctor}
        />
      );
      break;
    case 'records':
      view = (
        <TreatmentRecordsModule
          role="admin"
          currentUser={currentUser}
          records={state.treatmentRecords}
          patients={state.patients}
          doctors={state.doctors}
          onAddRecord={data.addTreatmentRecord}
          onUpdateRecord={data.updateTreatmentRecord}
        />
      );
      break;
    case 'billing':
      view = (
        <BillingModule
          role="admin"
          currentUser={currentUser}
          bills={state.bills}
          patients={state.patients}
          doctors={state.doctors}
          onAddBill={data.addBill}
          onRecordPayment={data.recordPayment}
        />
      );
      break;
    case 'followups':
      view = (
        <FollowUpsModule
          role="admin"
          currentUser={currentUser}
          followUps={state.followUps}
          patients={state.patients}
          doctors={state.doctors}
          onAddFollowUp={data.addFollowUp}
          onUpdateFollowUp={data.updateFollowUp}
        />
      );
      break;
    case 'reports':
      view = (
        <ReportsModule
          role="admin"
          patients={state.patients}
          appointments={state.appointments}
          bills={state.bills}
        />
      );
      break;
    case 'receptionists':
      view = (
        <ReceptionistsModule
          role="admin"
          currentUser={currentUser}
          receptionists={state.receptionists}
          doctors={state.doctors}
          onAddReceptionist={data.addReceptionist}
          onUpdateReceptionist={data.updateReceptionist}
        />
      );
      break;
    case 'inventory':
      view = (
        <InventoryModule
          currentUser={currentUser}
          inventory={state.inventory}
          onAdd={data.addInventoryItem}
          onUpdate={data.updateInventoryItem}
          onDelete={data.deleteInventoryItem}
        />
      );
      break;
    case 'staff':
      view = (
        <StaffRolesModule
          currentUser={currentUser}
          staffUsers={state.staffUsers}
          permissionFlags={state.receptionistPermissionFlags}
          onUpdateStaffUser={data.updateStaffUser}
          onUpdatePermissionFlags={data.updateReceptionistPermissionFlags}
        />
      );
      break;
    case 'security':
      view = (
        <BackupSecurityModule
          currentUser={currentUser}
          state={state}
          onResetDemoData={data.resetDemoData}
        />
      );
      break;
    default:
      break;
  }

  return (
    <DashboardLayout
      role="admin"
      modules={ADMIN_MODULES}
      activeKey={activeKey}
      onSelectModule={handleSelect}
      title={activeMeta?.label || 'Admin Dashboard'}
      user={currentUser}
      notifications={notifications}
      onLogout={handleLogout}
    >
      {view}
    </DashboardLayout>
  );
}
