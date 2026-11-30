import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data)).catch((e) => setError(errMsg(e)));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading...</p>;

  return (
    <>
      <h2>Admin Dashboard</h2>
      <div className="cards">
        <div className="card"><h3>{stats.users}</h3><p>Total Users</p></div>
        <div className="card"><h3>{stats.stores}</h3><p>Total Stores</p></div>
        <div className="card"><h3>{stats.ratings}</h3><p>Total Ratings</p></div>
      </div>
    </>
  );
}