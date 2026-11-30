import { useState } from 'react';
import api, { errMsg } from '../api';
import useList from '../useList';
import DataTable from '../components/DataTable';
import FilterBar from '../components/FilterBar';
import Stars from '../components/Stars';

function RateCell({ store, onDone }) {
  const [value, setValue] = useState(store.myRating || 5);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    try {
      await api.post(`/stores/${store.id}/rating`, { rating: Number(value) });
      onDone();
    } catch (e) {
      alert(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="rate">
      <select value={value} onChange={(e) => setValue(e.target.value)}>
        {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
      </select>
      <button onClick={save} disabled={busy}>{store.myRating ? 'Modify' : 'Submit'}</button>
    </span>
  );
}

export default function UserStores() {
  const { rows, loading, error, filters, setFilters, sort, toggleSort, refresh } = useList('/stores');

  const columns = [
    { key: 'name', label: 'Store Name', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'overallRating', label: 'Overall Rating', sortable: true, render: (r) => <Stars value={r.overallRating} empty="No ratings yet" /> },
    { key: 'myRating', label: 'My Rating', render: (r) => <Stars value={r.myRating} empty="Not rated" /> },
    { key: 'rate', label: 'Rate', render: (r) => <RateCell store={r} onDone={refresh} /> },
  ];

  return (
    <>
      <h2>Stores</h2>
      <FilterBar fields={[{ key: 'search', label: 'Search by name or address' }]} filters={filters} setFilters={setFilters} />
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      <DataTable columns={columns} rows={rows} sortBy={sort.sortBy} order={sort.order} onSort={toggleSort} />
    </>
  );
}