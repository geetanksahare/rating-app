import useList from '../useList';
import DataTable from '../components/DataTable';
import FilterBar from '../components/FilterBar';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'address', label: 'Address', sortable: true },
  { key: 'rating', label: 'Rating', sortable: true, render: (r) => r.rating ?? 'No ratings' },
];

const filterFields = [
  { key: 'name', label: 'Filter by name' },
  { key: 'email', label: 'Filter by email' },
  { key: 'address', label: 'Filter by address' },
];

export default function AdminStores() {
  const { rows, loading, error, filters, setFilters, sort, toggleSort } = useList('/admin/stores');
  return (
    <>
      <h2>Stores</h2>
      <FilterBar fields={filterFields} filters={filters} setFilters={setFilters} />
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      <DataTable columns={columns} rows={rows} sortBy={sort.sortBy} order={sort.order} onSort={toggleSort} />
    </>
  );
}