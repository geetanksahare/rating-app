import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import DataTable from '../components/DataTable';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'rating', label: 'Rating', sortable: true },
  { key: 'date', label: 'Date', sortable: true, render: (r) => new Date(r.date).toLocaleDateString() },
];

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' });

  useEffect(() => {
    api.get('/owner/dashboard').then((r) => setData(r.data)).catch((e) => setError(errMsg(e)));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading...</p>;

  const toggleSort = (key) =>
    setSort((s) => ({ sortBy: key, order: s.sortBy === key && s.order === 'asc' ? 'desc' : 'asc' }));

  const sorted = [...data.raters].sort((a, b) => {
    const x = a[sort.sortBy];
    const y = b[sort.sortBy];
    const c = typeof x === 'number' ? x - y : String(x).localeCompare(String(y));
    return sort.order === 'asc' ? c : -c;
  });

  return (
    <>
      <h2>{data.store.name}</h2>
      <p>{data.store.address}</p>
      <div className="cards">
        <div className="card"><h3>{data.averageRating ?? 'N/A'}</h3><p>Average Rating</p></div>
        <div className="card"><h3>{data.totalRatings}</h3><p>Total Ratings</p></div>
      </div>
      <h3>Users who rated your store</h3>
      <DataTable columns={columns} rows={sorted} sortBy={sort.sortBy} order={sort.order} onSort={toggleSort} empty="No ratings yet" />
    </>
  );
}