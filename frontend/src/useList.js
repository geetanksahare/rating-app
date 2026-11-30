import { useEffect, useState } from 'react';
import api, { errMsg } from './api';

export default function useList(url, defaultSort = 'name') {
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ sortBy: defaultSort, order: 'asc' });
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(() => {
      api
        .get(url, { params: { ...filters, ...sort } })
        .then((r) => { if (!cancelled) { setRows(r.data); setError(''); } })
        .catch((e) => { if (!cancelled) setError(errMsg(e)); })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 300); // small delay while typing in filters
    return () => { cancelled = true; clearTimeout(timer); };
  }, [url, filters, sort, tick]);

  const toggleSort = (key) =>
    setSort((s) => ({ sortBy: key, order: s.sortBy === key && s.order === 'asc' ? 'desc' : 'asc' }));

  return { rows, loading, error, filters, setFilters, sort, toggleSort, refresh: () => setTick((t) => t + 1) };
}