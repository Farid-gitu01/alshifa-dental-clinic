export default function DataTable({ columns, rows, emptyMessage = 'No records found.', keyField = 'id' }) {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-xs">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-primary/10 bg-background/70">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-primary/75 ${col.className || ''}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/8">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-text/55">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row[keyField]} className="transition-colors hover:bg-background/40">
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3 align-middle text-text/85 ${col.cellClassName || ''}`}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
