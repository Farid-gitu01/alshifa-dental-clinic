import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROLE_HOME_ROUTES } from '../../data/permissions.js';

export default function AccessRestricted({ role, message }) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-xs">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <ShieldAlert className="h-6 w-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-xl font-semibold text-primary">Access Restricted</h2>
      <p className="mt-2 text-sm leading-relaxed text-text/75">
        {message || 'Your current role does not have permission to access this module or clinical record.'}
      </p>
      <div className="mt-6">
        <Link
          to={ROLE_HOME_ROUTES[role] || '/portal/login'}
          className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
        >
          Return to My Dashboard
        </Link>
      </div>
    </div>
  );
}
