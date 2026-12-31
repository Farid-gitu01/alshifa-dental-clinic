import { useState } from 'react';
import Sidebar from '../components/portal/Sidebar.jsx';
import DashboardHeader from '../components/portal/DashboardHeader.jsx';

export default function DashboardLayout({
  role,
  modules,
  activeKey,
  onSelectModule,
  title,
  user,
  notifications,
  onLogout,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background text-text">
      <Sidebar
        role={role}
        modules={modules}
        activeKey={activeKey}
        onSelect={onSelectModule}
        onLogout={onLogout}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={title}
          user={user}
          notifications={notifications}
          onOpenSidebar={() => setSidebarOpen(true)}
          onLogout={onLogout}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mx-auto w-full max-w-7xl min-w-0 space-y-5">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
