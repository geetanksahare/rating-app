export default function FilterBar({ fields, filters, setFilters }) {
  const set = (key, value) => setFilters({ ...filters, [key]: value });
  return (
    <div className="filters">
      {fields.map((f) =>
        f.options ? (
          <select key={f.key} value={filters[f.key] || ''} onChange={(e) => set(f.key, e.target.value)}>
            <option value="">{f.label}</option>
            {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : (
          <input
            key={f.key}
            placeholder={f.label}
            value={filters[f.key] || ''}
            onChange={(e) => set(f.key, e.target.value)}
          />
        )
      )}
    </div>
  );
}