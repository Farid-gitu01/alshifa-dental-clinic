import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useClinicData } from '../../context/ClinicDataContext.jsx';
import { DOCTOR_MODULES } from '../../data/permissions.js';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import AccessRestricted from '../../components/portal/AccessRestricted.jsx';
import { getTodayISO } from '../../utils/portalUtils.js';

import RoleOverviewModule from '../portal/modules/RoleOverviewModule.jsx';
import PatientsModule from '../portal/modules/PatientsModule.jsx';
import AppointmentsModule from '../portal/modules/AppointmentsModule.jsx';
import WhatsAppModule from '../portal/modules/WhatsAppModule.jsx';
import TreatmentRecordsModule from '../portal/modules/TreatmentRecordsModule.jsx';
import BillingModule from '../portal/modules/BillingModule.jsx';
import FollowUpsModule from '../portal/modules/FollowUpsModule.jsx';
import ReportsModule from '../portal/modules/ReportsModule.jsx';
import ReceptionistsModule from '../portal/modules/ReceptionistsModule.jsx';

export default function DoctorDashboard() {
  const { module: routeModule } = useParams();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const data = useClinicData();
  const { state } = data;

  const isKnownAllowed = !routeModule || DOCTOR_MODULES.some((m) => m.key === routeModule);
  const activeKey = routeModule && isKnownAllowed ? routeModule : 'overview';
  const activeMeta = DOCTOR_MODULES.find((m) => m.key === activeKey);

  // Strict data isolation: Doctor ONLY sees records belonging to their own doctorId
  const myDoctorId = currentUser.doctorId;
  const myPatients = useMemo(() => state.patients.filter((p) => p.doctorId === myDoctorId), [state.patients, myDoctorId]);
  const myAppointments = useMemo(() => state.appointments.filter((a) => a.doctorId === myDoctorId), [state.appointments, myDoctorId]);
  const myRecords = useMemo(() => state.treatmentRecords.filter((r) => r.doctorId === myDoctorId), [state.treatmentRecords, myDoctorId]);
  const myBills = useMemo(() => state.bills.filter((b) => b.doctorId === myDoctorId), [state.bills, myDoctorId]);
  const myFollowUps = useMemo(() => state.followUps.filter((f) => f.doctorId === myDoctorId), [state.followUps, myDoctorId]);
  const myReceptionists = useMemo(() => state.receptionists.filter((r) => r.assignedDoctorId === myDoctorId), [state.receptionists, myDoctorId]);
  const myDoctorList = useMemo(() => state.doctors.filter((d) => d.id === myDoctorId), [state.doctors, myDoctorId]);
  const myLogs = useMemo(
    () => state.activityLogs.filter((l) => l.actor === currentUser.name || l.role === 'doctor'),
    [state.activityLogs, currentUser.name]
  );

  const today = getTodayISO();
  const todayCount = myAppointments.filter((a) => a.date === today).length;
  const pendingFuCount = myFollowUps.filter((f) => f.status !== 'Completed').length;
  const notifications = [
    todayCount > 0 ? `${todayCount} appointment(s) scheduled today.` : null,
    pendingFuCount > 0 ? `${pendingFuCount} follow-up(s) pending or upcoming.` : null,
  ].filter(Boolean);

  const handleSelect = (key) => navigate(`/doctor/dashboard/${key}`);
  const handleLogout = () => {
    logout();
    navigate('/portal/login', { replace: true });
  };

  let view = null;
  if (!isKnownAllowed) {
    view = <AccessRestricted role="doctor" message="Doctors cannot access admin-only modules such as global staff management, inventory, or backup settings." />;
  } else {
    switch (activeKey) {
      case 'overview':
        view = (
          <RoleOverviewModule
            role="doctor"
            currentUser={currentUser}
            patients={myPatients}
            appointments={myAppointments}
            followUps={myFollowUps}
            activityLogs={myLogs}
            onNavigate={handleSelect}
            onUpdateAppointment={data.updateAppointment}
          />
        );
        break;
      case 'patients':
        view = (
          <PatientsModule
            role="doctor"
            currentUser={currentUser}
            patients={myPatients}
            doctors={myDoctorList}
            onAddPatient={data.addPatient}
            onUpdatePatient={data.updatePatient}
          />
        );
        break;
      case 'appointments':
        view = (
          <AppointmentsModule
            role="doctor"
            currentUser={currentUser}
            appointments={myAppointments}
            patients={myPatients}
            doctors={myDoctorList}
            onAddAppointment={data.addAppointment}
            onUpdateAppointment={data.updateAppointment}
          />
        );
        break;
      case 'whatsapp':
        view = (
          <WhatsAppModule
            appointments={myAppointments}
            patients={myPatients}
            doctors={myDoctorList}
          />
        );
        break;
      case 'records':
        view = (
          <TreatmentRecordsModule
            role="doctor"
            currentUser={currentUser}
            records={myRecords}
            patients={myPatients}
            doctors={myDoctorList}
            onAddRecord={data.addTreatmentRecord}
            onUpdateRecord={data.updateTreatmentRecord}
          />
        );
        break;
      case 'billing':
        view = (
          <BillingModule
            role="doctor"
            currentUser={currentUser}
            bills={myBills}
            patients={myPatients}
            doctors={myDoctorList}
            onAddBill={data.addBill}
            onRecordPayment={data.recordPayment}
          />
        );
        break;
      case 'followups':
        view = (
          <FollowUpsModule
            role="doctor"
            currentUser={currentUser}
            followUps={myFollowUps}
            patients={myPatients}
            doctors={myDoctorList}
            onAddFollowUp={data.addFollowUp}
            onUpdateFollowUp={data.updateFollowUp}
          />
        );
        break;
      case 'reports':
        view = (
          <ReportsModule
            role="doctor"
            patients={myPatients}
            appointments={myAppointments}
            bills={myBills}
          />
        );
        break;
      case 'staff':
        view = (
          <ReceptionistsModule
            role="doctor"
            currentUser={currentUser}
            receptionists={myReceptionists}
            doctors={myDoctorList}
            onAddReceptionist={data.addReceptionist}
            onUpdateReceptionist={data.updateReceptionist}
          />
        );
        break;
      default:
        break;
    }
  }

  return (
    <DashboardLayout
      role="doctor"
      modules={DOCTOR_MODULES}
      activeKey={activeKey}
      onSelectModule={handleSelect}
      title={activeMeta?.label || 'Doctor Dashboard'}
      user={currentUser}
      notifications={notifications}
      onLogout={handleLogout}
    >
      {view}
    </DashboardLayout>
  );
}
