import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { errMsg } from '../api';

export default function AdminUserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/admin/users/${id}`).then((r) => setUser(r.data)).catch((e) => setError(errMsg(e)));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="form-box">
      <h2>User Details</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Address:</b> {user.address}</p>
      <p><b>Role:</b> {user.role}</p>
      {user.role === 'OWNER' && <p><b>Store Rating:</b> {user.rating ?? 'No ratings yet'}</p>}
      <Link to="/admin/users">Back to users</Link>
    </div>
  );
}