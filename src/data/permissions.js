/**
 * Centralized Role-Based Access Control (RBAC) Matrix.
 * Structured so future backend authorization can enforce the exact same keys.
 */

export const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor',
  RECEPTIONIST: 'receptionist',
};

export const ROLE_LABELS = {
  admin: 'Admin',
  doctor: 'Doctor',
  receptionist: 'Receptionist',
};

export const ROLE_HOME_ROUTES = {
  admin: '/admin/dashboard',
  doctor: '/doctor/dashboard',
  receptionist: '/receptionist/dashboard',
};

export const ROLE_PERMISSIONS = {
  admin: {
    completeSystemAccess: true,
    manageDoctors: true,
    manageOwnReceptionist: true,
    manageAllReceptionists: true,
    viewAllPatients: true,
    viewAssignedPatients: true,
    createTreatmentRecords: true,
    createPrescriptions: true,
    editClinicalDiagnosis: true,
    manageAppointmentsScope: 'all',
    managePaymentsScope: 'all',
    viewReportsScope: 'all',
    manageInventory: true,
    manageStaffRoles: true,
    manageBackupSecurity: true,
  },
  doctor: {
    completeSystemAccess: false,
    manageDoctors: false,
    manageOwnReceptionist: true,
    manageAllReceptionists: false,
    viewAllPatients: false,
    viewAssignedPatients: true,
    createTreatmentRecords: true,
    createPrescriptions: true,
    editClinicalDiagnosis: true,
    manageAppointmentsScope: 'own',
    managePaymentsScope: 'own',
    viewReportsScope: 'own',
    manageInventory: false,
    manageStaffRoles: false,
    manageBackupSecurity: false,
  },
  receptionist: {
    completeSystemAccess: false,
    manageDoctors: false,
    manageOwnReceptionist: false,
    manageAllReceptionists: false,
    viewAllPatients: false,
    viewAssignedPatients: true,
    createTreatmentRecords: false,
    createPrescriptions: false,
    editClinicalDiagnosis: false,
    manageAppointmentsScope: 'assigned',
    managePaymentsScope: 'assigned',
    viewReportsScope: 'limited',
    manageInventory: false,
    manageStaffRoles: false,
    manageBackupSecurity: false,
  },
};

export function hasPermission(role, permissionKey) {
  return Boolean(ROLE_PERMISSIONS[role]?.[permissionKey]);
}

/* Exact 12 Admin Modules */
export const ADMIN_MODULES = [
  { key: 'patients', label: 'Patient Management', shortLabel: 'Patients', icon: 'Users' },
  { key: 'appointments', label: 'Appointment Management', shortLabel: 'Appointments', icon: 'CalendarDays' },
  { key: 'whatsapp', label: 'WhatsApp Integration', shortLabel: 'WhatsApp', icon: 'MessageCircle' },
  { key: 'doctors', label: 'Doctor Dashboard Mgmt', shortLabel: 'Doctors', icon: 'Stethoscope' },
  { key: 'records', label: 'Digital Treatment Records', shortLabel: 'Treatments', icon: 'FileText' },
  { key: 'billing', label: 'Billing & Payments', shortLabel: 'Billing', icon: 'Receipt' },
  { key: 'followups', label: 'Follow-up Management', shortLabel: 'Follow-ups', icon: 'CalendarClock' },
  { key: 'reports', label: 'Reports & Analytics', shortLabel: 'Reports', icon: 'BarChart3' },
  { key: 'receptionists', label: 'Receptionist Mgmt', shortLabel: 'Receptionists', icon: 'UserCheck' },
  { key: 'inventory', label: 'Inventory Management', shortLabel: 'Inventory', icon: 'Package' },
  { key: 'staff', label: 'Staff & Role Management', shortLabel: 'Staff & Roles', icon: 'ShieldCheck' },
  { key: 'security', label: 'Backup & Security', shortLabel: 'Backup & Security', icon: 'Database' },
];

/* Exact 9 Doctor Modules */
export const DOCTOR_MODULES = [
  { key: 'overview', label: 'Doctor Dashboard', shortLabel: 'Dashboard', icon: 'LayoutDashboard' },
  { key: 'patients', label: 'Patient Management', shortLabel: 'Patients', icon: 'Users' },
  { key: 'appointments', label: 'Appointment Management', shortLabel: 'Appointments', icon: 'CalendarDays' },
  { key: 'whatsapp', label: 'WhatsApp Integration', shortLabel: 'WhatsApp', icon: 'MessageCircle' },
  { key: 'records', label: 'Digital Treatment Records', shortLabel: 'Treatments', icon: 'FileText' },
  { key: 'billing', label: 'Billing & Payments', shortLabel: 'Billing', icon: 'Receipt' },
  { key: 'followups', label: 'Follow-up Management', shortLabel: 'Follow-ups', icon: 'CalendarClock' },
  { key: 'reports', label: 'Reports & Analytics', shortLabel: 'Reports', icon: 'BarChart3' },
  { key: 'staff', label: 'Staff & Role Management', shortLabel: 'My Receptionist', icon: 'UserCheck' },
];

/* Exact 6 Receptionist Modules */
export const RECEPTIONIST_MODULES = [
  { key: 'overview', label: 'Receptionist Dashboard', shortLabel: 'Dashboard', icon: 'LayoutDashboard' },
  { key: 'patients', label: 'Patient Management', shortLabel: 'Patients', icon: 'Users' },
  { key: 'appointments', label: 'Appointment Management', shortLabel: 'Appointments', icon: 'CalendarDays' },
  { key: 'whatsapp', label: 'WhatsApp Integration', shortLabel: 'WhatsApp', icon: 'MessageCircle' },
  { key: 'billing', label: 'Billing & Payments', shortLabel: 'Billing', icon: 'Receipt' },
  { key: 'followups', label: 'Follow-up Management', shortLabel: 'Follow-ups', icon: 'CalendarClock' },
];

export const ROLE_MODULES = {
  admin: ADMIN_MODULES,
  doctor: DOCTOR_MODULES,
  receptionist: RECEPTIONIST_MODULES,
};
