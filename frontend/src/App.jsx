import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import AdminUserDetail from './pages/AdminUserDetail';
import AddUser from './pages/AddUser';
import AddStore from './pages/AddStore';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';

const guard = (roles, page) => <ProtectedRoute roles={roles}>{page}</ProtectedRoute>;

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/admin" element={guard(['ADMIN'], <AdminDashboard />)} />
            <Route path="/admin/users" element={guard(['ADMIN'], <AdminUsers />)} />
            <Route path="/admin/users/:id" element={guard(['ADMIN'], <AdminUserDetail />)} />
            <Route path="/admin/stores" element={guard(['ADMIN'], <AdminStores />)} />
            <Route path="/admin/add-user" element={guard(['ADMIN'], <AddUser />)} />
            <Route path="/admin/add-store" element={guard(['ADMIN'], <AddStore />)} />

            <Route path="/stores" element={guard(['USER'], <UserStores />)} />
            <Route path="/owner" element={guard(['OWNER'], <OwnerDashboard />)} />

            <Route path="/change-password" element={guard(undefined, <ChangePassword />)} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}