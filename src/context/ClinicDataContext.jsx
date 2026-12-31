import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createInitialPortalState } from '../data/portalDemoData.js';
import { computeBillStatus, generateId } from '../utils/portalUtils.js';

const STORAGE_KEY = 'alshifa-portal-data-v1';
const ClinicDataContext = createContext(null);

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPortalState();
    const parsed = JSON.parse(raw);
    const seed = createInitialPortalState();
    return { ...seed, ...parsed };
  } catch {
    return createInitialPortalState();
  }
}

export function ClinicDataProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const addActivity = useCallback((actor, role, action) => {
    setState((prev) => ({
      ...prev,
      activityLogs: [
        {
          id: generateId('log'),
          timestamp: new Date().toISOString(),
          actor,
          role,
          action,
        },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  const recordLoginEvent = useCallback((email, role, status) => {
    setState((prev) => ({
      ...prev,
      loginLogs: [
        {
          id: generateId('login'),
          timestamp: new Date().toISOString(),
          email,
          role,
          status,
        },
        ...prev.loginLogs,
      ].slice(0, 60),
    }));
  }, []);

  // Patients CRUD
  const addPatient = useCallback((patient, actor) => {
    const record = { ...patient, id: generateId('pat'), createdAt: new Date().toISOString().slice(0, 10) };
    setState((prev) => ({
      ...prev,
      patients: [record, ...prev.patients],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Registered patient: ${record.name}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return record;
  }, []);

  const updatePatient = useCallback((id, patch, actor) => {
    setState((prev) => ({
      ...prev,
      patients: prev.patients.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated patient profile: ${patch.name || id}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Appointments CRUD
  const addAppointment = useCallback((appointment, actor) => {
    const record = { ...appointment, id: generateId('apt'), status: appointment.status || 'Scheduled' };
    setState((prev) => ({
      ...prev,
      appointments: [record, ...prev.appointments],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Scheduled appointment (${record.treatment}) for ${record.date}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return record;
  }, []);

  const updateAppointment = useCallback((id, patch, actor) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated appointment ${id}${patch.status ? ` → ${patch.status}` : ''}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Treatment Records CRUD (Admin & Doctor only)
  const addTreatmentRecord = useCallback((recordInput, actor) => {
    const record = { ...recordInput, id: generateId('rec') };
    setState((prev) => ({
      ...prev,
      treatmentRecords: [record, ...prev.treatmentRecords],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Created digital treatment record (${record.id}).` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return record;
  }, []);

  const updateTreatmentRecord = useCallback((id, patch, actor) => {
    setState((prev) => ({
      ...prev,
      treatmentRecords: prev.treatmentRecords.map((r) => (r.id === id ? { ...r, ...patch } : r)),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated treatment record (${id}).` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Billing & Payments CRUD
  const addBill = useCallback((billInput, actor) => {
    const totalAmount = Math.max(0, Number(billInput.totalAmount) || 0);
    const paidAmount = Math.min(totalAmount, Math.max(0, Number(billInput.paidAmount) || 0));
    const status = computeBillStatus(totalAmount, paidAmount);
    const record = {
      ...billInput,
      id: generateId('bill'),
      invoiceNo: `INV-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      totalAmount,
      paidAmount,
      status,
    };
    setState((prev) => ({
      ...prev,
      bills: [record, ...prev.bills],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Created bill ${record.invoiceNo} (₹${totalAmount}).` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return record;
  }, []);

  const recordPayment = useCallback((id, additionalAmount, method, actor) => {
    setState((prev) => ({
      ...prev,
      bills: prev.bills.map((bill) => {
        if (bill.id !== id) return bill;
        const paidAmount = Math.min(
          bill.totalAmount,
          Math.max(0, (Number(bill.paidAmount) || 0) + (Number(additionalAmount) || 0))
        );
        return {
          ...bill,
          paidAmount,
          method: method || bill.method,
          status: computeBillStatus(bill.totalAmount, paidAmount),
        };
      }),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Recorded payment of ₹${additionalAmount} on bill ${id}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Follow-ups CRUD
  const addFollowUp = useCallback((input, actor) => {
    const record = { ...input, id: generateId('fu'), status: input.status || 'Upcoming' };
    setState((prev) => ({
      ...prev,
      followUps: [record, ...prev.followUps],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Scheduled follow-up for ${record.nextDate}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return record;
  }, []);

  const updateFollowUp = useCallback((id, patch, actor) => {
    setState((prev) => ({
      ...prev,
      followUps: prev.followUps.map((f) => (f.id === id ? { ...f, ...patch } : f)),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated follow-up ${id}${patch.status ? ` → ${patch.status}` : ''}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Doctors CRUD (Admin only)
  const addDoctor = useCallback((input, actor) => {
    const doctorId = generateId('doc');
    const doctorRecord = {
      id: doctorId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      qualification: input.qualification,
      experience: input.experience,
      schedule: input.schedule,
      status: 'active',
    };
    const staffRecord = {
      id: generateId('usr'),
      name: input.name,
      email: input.email,
      password: input.password || 'AlShifa@Doctor123',
      role: 'doctor',
      status: 'active',
      doctorId,
      assignedDoctorId: null,
    };
    setState((prev) => ({
      ...prev,
      doctors: [doctorRecord, ...prev.doctors],
      staffUsers: [staffRecord, ...prev.staffUsers],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Added doctor account: ${doctorRecord.name}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return doctorRecord;
  }, []);

  const updateDoctor = useCallback((doctorId, patch, actor) => {
    setState((prev) => ({
      ...prev,
      doctors: prev.doctors.map((d) => (d.id === doctorId ? { ...d, ...patch } : d)),
      staffUsers: prev.staffUsers.map((u) =>
        u.doctorId === doctorId
          ? {
              ...u,
              ...(patch.name ? { name: patch.name } : {}),
              ...(patch.email ? { email: patch.email } : {}),
              ...(patch.status ? { status: patch.status } : {}),
            }
          : u
      ),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated doctor ${patch.name || doctorId}${patch.status ? ` (${patch.status})` : ''}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Receptionists CRUD (Admin manages all, Doctor manages own)
  const addReceptionist = useCallback((input, actor) => {
    const recId = generateId('recp');
    const receptionistRecord = {
      id: recId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      shift: input.shift || 'Mon–Sat • Morning & Evening',
      assignedDoctorId: input.assignedDoctorId,
      status: 'active',
      permissions: input.permissions || {
        viewPatients: true,
        bookAppointments: true,
        checkInPatients: true,
        manageBilling: true,
        manageFollowUps: true,
      },
    };
    const staffRecord = {
      id: generateId('usr'),
      name: input.name,
      email: input.email,
      password: input.password || 'AlShifa@Recep123',
      role: 'receptionist',
      status: 'active',
      doctorId: null,
      assignedDoctorId: input.assignedDoctorId,
      receptionistId: recId,
    };
    setState((prev) => ({
      ...prev,
      receptionists: [receptionistRecord, ...prev.receptionists],
      staffUsers: [staffRecord, ...prev.staffUsers],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Added receptionist account: ${receptionistRecord.name}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
    return receptionistRecord;
  }, []);

  const updateReceptionist = useCallback((recId, patch, actor) => {
    setState((prev) => ({
      ...prev,
      receptionists: prev.receptionists.map((r) => (r.id === recId ? { ...r, ...patch } : r)),
      staffUsers: prev.staffUsers.map((u) =>
        u.receptionistId === recId
          ? {
              ...u,
              ...(patch.name ? { name: patch.name } : {}),
              ...(patch.email ? { email: patch.email } : {}),
              ...(patch.status ? { status: patch.status } : {}),
              ...(patch.assignedDoctorId ? { assignedDoctorId: patch.assignedDoctorId } : {}),
            }
          : u
      ),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated receptionist ${patch.name || recId}${patch.status ? ` (${patch.status})` : ''}.` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  // Staff User toggle (Admin only)
  const updateStaffUser = useCallback((userId, patch, actor) => {
    setState((prev) => {
      const target = prev.staffUsers.find((u) => u.id === userId);
      return {
        ...prev,
        staffUsers: prev.staffUsers.map((u) => (u.id === userId ? { ...u, ...patch } : u)),
        doctors: target?.doctorId && patch.status
          ? prev.doctors.map((d) => (d.id === target.doctorId ? { ...d, status: patch.status } : d))
          : prev.doctors,
        receptionists: target?.receptionistId && patch.status
          ? prev.receptionists.map((r) => (r.id === target.receptionistId ? { ...r, status: patch.status } : r))
          : prev.receptionists,
        activityLogs: [
          { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated staff account ${target?.email || userId}.` },
          ...prev.activityLogs,
        ].slice(0, 80),
      };
    });
  }, []);

  // Inventory CRUD (Admin only)
  const addInventoryItem = useCallback((input, actor) => {
    const record = {
      ...input,
      id: generateId('inv'),
      quantity: Math.max(0, Number(input.quantity) || 0),
      minStock: Math.max(0, Number(input.minStock) || 0),
    };
    setState((prev) => ({
      ...prev,
      inventory: [record, ...prev.inventory],
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Added inventory item: ${record.name}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  const updateInventoryItem = useCallback((id, patch, actor) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) => (i.id === id ? { ...i, ...patch } : i)),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Updated inventory item: ${patch.name || id}` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  const deleteInventoryItem = useCallback((id, actor) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.filter((i) => i.id !== id),
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: `Removed inventory item (${id}).` },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  const updateReceptionistPermissionFlags = useCallback((flags, actor) => {
    setState((prev) => ({
      ...prev,
      receptionistPermissionFlags: { ...prev.receptionistPermissionFlags, ...flags },
      activityLogs: [
        { id: generateId('log'), timestamp: new Date().toISOString(), actor: actor.name, role: actor.role, action: 'Updated receptionist role permission defaults.' },
        ...prev.activityLogs,
      ].slice(0, 80),
    }));
  }, []);

  const resetDemoData = useCallback((actor) => {
    const fresh = createInitialPortalState();
    fresh.activityLogs = [
      {
        id: generateId('log'),
        timestamp: new Date().toISOString(),
        actor: actor?.name || 'Admin',
        role: actor?.role || 'admin',
        action: 'Reset portal demo data back to initial seed state.',
      },
    ];
    setState(fresh);
  }, []);

  const value = useMemo(
    () => ({
      state,
      addActivity,
      recordLoginEvent,
      addPatient,
      updatePatient,
      addAppointment,
      updateAppointment,
      addTreatmentRecord,
      updateTreatmentRecord,
      addBill,
      recordPayment,
      addFollowUp,
      updateFollowUp,
      addDoctor,
      updateDoctor,
      addReceptionist,
      updateReceptionist,
      updateStaffUser,
      addInventoryItem,
      updateInventoryItem,
      deleteInventoryItem,
      updateReceptionistPermissionFlags,
      resetDemoData,
    }),
    [
      state,
      addActivity,
      recordLoginEvent,
      addPatient,
      updatePatient,
      addAppointment,
      updateAppointment,
      addTreatmentRecord,
      updateTreatmentRecord,
      addBill,
      recordPayment,
      addFollowUp,
      updateFollowUp,
      addDoctor,
      updateDoctor,
      addReceptionist,
      updateReceptionist,
      updateStaffUser,
      addInventoryItem,
      updateInventoryItem,
      deleteInventoryItem,
      updateReceptionistPermissionFlags,
      resetDemoData,
    ]
  );

  return (
    <ClinicDataContext.Provider value={value}>
      {children}
    </ClinicDataContext.Provider>
  );
}

export function useClinicData() {
  const ctx = useContext(ClinicDataContext);
  if (!ctx) throw new Error('useClinicData must be used within ClinicDataProvider');
  return ctx;
}
