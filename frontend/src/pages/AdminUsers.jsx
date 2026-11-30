import { Link } from 'react-router-dom';
import useList from '../useList';
import DataTable from '../components/DataTable';
import FilterBar from '../components/FilterBar';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'address', label: 'Address', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'view', label: 'Details', render: (r) => <Link to={`/admin/users/${r.id}`}>View</Link> },
];

const filterFields = [
  { key: 'name', label: 'Filter by name' },
  { key: 'email', label: 'Filter by email' },
  { key: 'address', label: 'Filter by address' },
  { key: 'role', label: 'All roles', options: ['ADMIN', 'USER', 'OWNER'] },
];

export default function AdminUsers() {
  const { rows, loading, error, filters, setFilters, sort, toggleSort } = useList('/admin/users');
  return (
    <>
      <h2>Users</h2>
      <FilterBar fields={filterFields} filters={filters} setFilters={setFilters} />
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      <DataTable columns={columns} rows={rows} sortBy={sort.sortBy} order={sort.order} onSort={toggleSort} />
    </>
  );
}