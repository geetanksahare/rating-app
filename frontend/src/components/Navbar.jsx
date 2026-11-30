import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const links = {
  ADMIN: [['/admin', 'Dashboard'], ['/admin/users', 'Users'], ['/admin/stores', 'Stores'],
          ['/admin/add-user', 'Add User'], ['/admin/add-store', 'Add Store']],
  USER: [['/stores', 'Stores']],
  OWNER: [['/owner', 'Dashboard']],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  if (!user) return null;

  return (
    <nav className="navbar">
      <strong>Store Ratings</strong>
      {links[user.role].map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      <Link to="/change-password">Change Password</Link>
      <span className="spacer" />
      <span>{user.role}</span>
      <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
    </nav>
  );
}