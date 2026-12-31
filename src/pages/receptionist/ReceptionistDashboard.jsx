import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useClinicData } from '../../context/ClinicDataContext.jsx';
import { RECEPTIONIST_MODULES } from '../../data/permissions.js';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import AccessRestricted from '../../components/portal/AccessRestricted.jsx';
import { getTodayISO } from '../../utils/portalUtils.js';

import RoleOverviewModule from '../portal/modules/RoleOverviewModule.jsx';
import PatientsModule from '../portal/modules/PatientsModule.jsx';
import AppointmentsModule from '../portal/modules/AppointmentsModule.jsx';
import WhatsAppModule from '../portal/modules/WhatsAppModule.jsx';
import BillingModule from '../portal/modules/BillingModule.jsx';
import FollowUpsModule from '../portal/modules/FollowUpsModule.jsx';

export default function ReceptionistDashboard() {
  const { module: routeModule } = useParams();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const data = useClinicData();
  const { state } = data;

  const isKnownAllowed = !routeModule || RECEPTIONIST_MODULES.some((m) => m.key === routeModule);
  const activeKey = routeModule && isKnownAllowed ? routeModule : 'overview';
  const activeMeta = RECEPTIONIST_MODULES.find((m) => m.key === activeKey);

  // Strict data isolation: Receptionist ONLY sees their assigned doctor's data
  const assignedDocId = currentUser.assignedDoctorId;
  const assignedPatients = useMemo(() => state.patients.filter((p) => p.doctorId === assignedDocId), [state.patients, assignedDocId]);
  const assignedAppointments = useMemo(() => state.appointments.filter((a) => a.doctorId === assignedDocId), [state.appointments, assignedDocId]);
  const assignedBills = useMemo(() => state.bills.filter((b) => b.doctorId === assignedDocId), [state.bills, assignedDocId]);
  const assignedFollowUps = useMemo(() => state.followUps.filter((f) => f.doctorId === assignedDocId), [state.followUps, assignedDocId]);
  const assignedDoctors = useMemo(() => state.doctors.filter((d) => d.id === assignedDocId), [state.doctors, assignedDocId]);

  const today = getTodayISO();
  const todayCount = assignedAppointments.filter((a) => a.date === today).length;
  const pendingFuCount = assignedFollowUps.filter((f) => f.status !== 'Completed').length;
  const notifications = [
    todayCount > 0 ? `${todayCount} appointment(s) today for assigned doctor.` : null,
    pendingFuCount > 0 ? `${pendingFuCount} follow-up call(s) pending.` : null,
  ].filter(Boolean);

  const handleSelect = (key) => navigate(`/receptionist/dashboard/${key}`);
  const handleLogout = () => {
    logout();
    navigate('/portal/login', { replace: true });
  };

  let view = null;
  if (!isKnownAllowed) {
    view = (
      <AccessRestricted
        role="receptionist"
        message="Receptionists cannot access clinical diagnosis, treatment records, prescriptions, doctor management, inventory, or system settings."
      />
    );
  } else {
    switch (activeKey) {
      case 'overview':
        view = (
          <RoleOverviewModule
            role="receptionist"
            currentUser={currentUser}
            patients={assignedPatients}
            appointments={assignedAppointments}
            followUps={assignedFollowUps}
            activityLogs={[]}
            onNavigate={handleSelect}
            onUpdateAppointment={data.updateAppointment}
          />
        );
        break;
      case 'patients':
        view = (
          <PatientsModule
            role="receptionist"
            currentUser={currentUser}
            patients={assignedPatients}
            doctors={assignedDoctors}
            onAddPatient={data.addPatient}
            onUpdatePatient={data.updatePatient}
          />
        );
        break;
      case 'appointments':
        view = (
          <AppointmentsModule
            role="receptionist"
            currentUser={currentUser}
            appointments={assignedAppointments}
            patients={assignedPatients}
            doctors={assignedDoctors}
            onAddAppointment={data.addAppointment}
            onUpdateAppointment={data.updateAppointment}
          />
        );
        break;
      case 'whatsapp':
        view = (
          <WhatsAppModule
            appointments={assignedAppointments}
            patients={assignedPatients}
            doctors={assignedDoctors}
          />
        );
        break;
      case 'billing':
        view = (
          <BillingModule
            role="receptionist"
            currentUser={currentUser}
            bills={assignedBills}
            patients={assignedPatients}
            doctors={assignedDoctors}
            onAddBill={data.addBill}
            onRecordPayment={data.recordPayment}
          />
        );
        break;
      case 'followups':
        view = (
          <FollowUpsModule
            role="receptionist"
            currentUser={currentUser}
            followUps={assignedFollowUps}
            patients={assignedPatients}
            doctors={assignedDoctors}
            onAddFollowUp={data.addFollowUp}
            onUpdateFollowUp={data.updateFollowUp}
          />
        );
        break;
      default:
        break;
    }
  }

  return (
    <DashboardLayout
      role="receptionist"
      modules={RECEPTIONIST_MODULES}
      activeKey={activeKey}
      onSelectModule={handleSelect}
      title={activeMeta?.label || 'Receptionist Dashboard'}
      user={currentUser}
      notifications={notifications}
      onLogout={handleLogout}
    >
      {view}
    </DashboardLayout>
  );
}
