import { NavLink, useNavigate } from 'react-router-dom';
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
      <strong className="brand"><span className="brand-mark">★</span>Store Ratings</strong>
      <div className="nav-links">
        {links[user.role].map(([to, label]) => (
          <NavLink key={to} to={to} end>{label}</NavLink>
        ))}
        <NavLink to="/change-password">Change Password</NavLink>
      </div>
      <span className="spacer" />
      <span className="role">{user.role}</span>
      <button onClick={() => { logout(); nav('/login'); }}>Logout</button>
    </nav>
  );
}