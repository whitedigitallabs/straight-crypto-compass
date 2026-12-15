export default function SpecTable({ table }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-secondary/60">
            {table.columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.1em] text-secondary-foreground"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-border align-top">
              {row.map((cell, index) => (
                <td
                  key={cell}
                  className={
                    index === 0
                      ? "px-4 py-3 font-medium text-foreground"
                      : "px-4 py-3 leading-relaxed text-foreground/80"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}