import DataTable from '../../../components/portal/DataTable.jsx';
import StatusBadge from '../../../components/portal/StatusBadge.jsx';

export default function StaffRolesModule({
  currentUser,
  staffUsers,
  permissionFlags,
  onUpdateStaffUser,
  onUpdatePermissionFlags,
}) {
  const columns = [
    { key: 'name', label: 'Staff User', render: (r) => <div><p className="font-semibold text-primary">{r.name}</p><p className="text-xs text-text/55">{r.email}</p></div> },
    {
      key: 'role',
      label: 'Role',
      render: (r) => (
        <select
          value={r.role}
          disabled={r.id === currentUser.id}
          onChange={(e) => onUpdateStaffUser(r.id, { role: e.target.value }, currentUser)}
          className="rounded-lg border border-primary/15 bg-white px-2.5 py-1 text-xs font-medium capitalize text-primary disabled:opacity-60"
        >
          <option value="admin">admin</option>
          <option value="doctor">doctor</option>
          <option value="receptionist">receptionist</option>
        </select>
      ),
    },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge value={r.status} /> },
    {
      key: 'actions',
      label: 'Action',
      render: (r) =>
        r.id === currentUser.id ? (
          <span className="text-xs text-text/50">Current user</span>
        ) : (
          <button
            type="button"
            onClick={() =>
              onUpdateStaffUser(r.id, { status: r.status === 'active' ? 'inactive' : 'active' }, currentUser)
            }
            className="rounded-lg border border-primary/15 px-3 py-1 text-xs font-medium text-primary hover:bg-background cursor-pointer"
          >
            {r.status === 'active' ? 'Deactivate' : 'Activate'}
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-5">
      <DataTable columns={columns} rows={staffUsers} />

      <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
        <h3 className="font-display text-base font-semibold text-primary">
          Role Permission Matrix (Reference)
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-primary/10 bg-background/60">
                <th className="px-3 py-2.5 font-semibold text-primary">Permission</th>
                <th className="px-3 py-2.5 font-semibold text-primary">Admin</th>
                <th className="px-3 py-2.5 font-semibold text-primary">Doctor</th>
                <th className="px-3 py-2.5 font-semibold text-primary">Receptionist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/8 text-text/80">
              {[
                ['Complete system access', 'Yes', 'No', 'No'],
                ['Manage doctors', 'Yes', 'No', 'No'],
                ['Manage own receptionist', 'Yes', 'Yes', 'No'],
                ['View all patients', 'Yes', 'No', 'No'],
                ['View assigned patients', 'Yes', 'Yes', 'Yes'],
                ['Create treatment records & prescriptions', 'Yes', 'Yes', 'No'],
                ['Manage appointments', 'All', 'Own', 'Assigned'],
                ['Manage payments', 'All', 'Own', 'Assigned'],
                ['View reports', 'All', 'Own', 'Limited'],
              ].map(([perm, a, d, r]) => (
                <tr key={perm}>
                  <td className="px-3 py-2 font-medium text-primary">{perm}</td>
                  <td className="px-3 py-2">{a}</td>
                  <td className="px-3 py-2">{d}</td>
                  <td className="px-3 py-2">{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-xs">
        <h3 className="font-display text-base font-semibold text-primary">
          Receptionist Default Permission Controls
        </h3>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          {Object.entries(permissionFlags).map(([key, enabled]) => (
            <label key={key} className="flex items-center gap-2.5 rounded-xl border border-primary/10 bg-background/50 p-3 text-xs font-medium text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(enabled)}
                onChange={(e) => onUpdatePermissionFlags({ [key]: e.target.checked }, currentUser)}
              />
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase())}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
