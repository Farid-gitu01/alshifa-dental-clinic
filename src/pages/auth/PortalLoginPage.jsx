import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLE_HOME_ROUTES } from '../../data/permissions.js';
import { PORTAL_CLINIC } from '../../data/portalDemoData.js';

export default function PortalLoginPage() {
  const { currentUser, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated && currentUser) {
      navigate(ROLE_HOME_ROUTES[currentUser.role] || '/', { replace: true });
    }
  }, [isAuthenticated, currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(ROLE_HOME_ROUTES[result.user.role] || '/', { replace: true });
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10 text-text">
      <div className="w-full max-w-md space-y-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-primary/75 hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Public Clinic Website
        </Link>

        <div className="rounded-3xl border border-primary/12 bg-white p-6 shadow-xl shadow-primary/8 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-xl font-semibold text-primary">
                {PORTAL_CLINIC.name}
              </h1>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent">
                Internal Management Portal • Demo
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="portal-email" className="block text-xs font-semibold text-primary">
                Username / Email
              </label>
              <input
                id="portal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@alshifadental.demo"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-primary/15 bg-background/50 px-3.5 text-sm text-text focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25"
              />
            </div>

            <div>
              <label htmlFor="portal-password" className="block text-xs font-semibold text-primary">
                Password
              </label>
              <input
                id="portal-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-primary/15 bg-background/50 px-3.5 text-sm text-text focus:border-accent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/25"
              />
            </div>

            <button
              type="submit"
              className="min-h-[46px] w-full rounded-xl bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary/90 cursor-pointer"
            >
              Sign In to Portal
            </button>
          </form>

          {/* Clearly labeled DEMO Credentials (Admin & Doctor only — no public receptionist demo) */}
          <div className="mt-6 space-y-2.5 rounded-2xl border border-accent/30 bg-background p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
              DEMO Credentials (Frontend Only)
            </p>
            <div className="grid gap-2 text-xs">
              <button
                type="button"
                onClick={() => fillDemo('admin@alshifadental.demo', 'AlShifa@Admin123')}
                className="flex flex-col rounded-xl border border-primary/10 bg-white px-3 py-2 text-left transition-colors hover:border-accent cursor-pointer"
              >
                <span className="font-semibold text-primary">Admin Demo Account</span>
                <span className="text-text/70">admin@alshifadental.demo / AlShifa@Admin123</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('doctor@alshifadental.demo', 'AlShifa@Doctor123')}
                className="flex flex-col rounded-xl border border-primary/10 bg-white px-3 py-2 text-left transition-colors hover:border-accent cursor-pointer"
              >
                <span className="font-semibold text-primary">Doctor Demo Account</span>
                <span className="text-text/70">doctor@alshifadental.demo / AlShifa@Doctor123</span>
              </button>
            </div>
            <p className="text-[11px] text-text/55">
              Note: Receptionist accounts can be created inside Admin or Doctor dashboards. This is frontend demo auth only — not production security.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
