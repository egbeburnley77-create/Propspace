import { useState, useEffect, useRef } from 'react';
import { fetchProperties } from '../api/property.api';
import PropertyCard from '../components/ui/PropertyCard';
import FilterSidebar from '../components/ui/FilterSidebar';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import ErrorBanner from '../components/ui/ErrorBanner';

const PublicFeedPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({});
  const abortRef = useRef(null);

  const loadProperties = async (params) => {
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError('');
    try {
      const { data } = await fetchProperties(params);
      setProperties(data);
    } catch (err) {
      if (err.name !== 'CanceledError') {
        setError(err.response?.data?.message || 'Failed to load properties.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties(filters);
    return () => abortRef.current?.abort();
  }, [filters]);

  const handleFilter = (newFilters) => setFilters(newFilters);

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Browse Properties</h1>
        <p className="page-subtitle">Find your next home or investment</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <FilterSidebar onFilter={handleFilter} />

        <main style={{ flex: 1, minWidth: '300px' }}>
          {error && <div style={{ marginBottom: '1rem' }}><ErrorBanner message={error} /></div>}
          {loading ? (
            <Spinner size="lg" />
          ) : properties.length === 0 ? (
            <EmptyState message="No properties match your search." />
          ) : (
            <div className="grid-cards">
              {properties.map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default PublicFeedPage;
