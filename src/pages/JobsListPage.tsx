import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Briefcase, Filter, PlusCircle, RotateCcw, Search } from 'lucide-react';
import { JobCard } from '../components/JobCard';
import { useApp } from '../context/AppContext';
import type { JobModality } from '../types/domain';

export function JobsListPage({ initialTab = 'all' }: { initialTab?: 'all' | 'mine' }) {
  const { jobs, activeUser, activeUserId, hasAppliedToJob } = useApp();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [tab, setTab] = useState<'all' | 'mine'>(
    location.pathname === '/mis-ofertas' ? 'mine' : initialTab
  );
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('ubicacion') ?? '');
  const [selectedModality, setSelectedModality] = useState<string>(
    searchParams.get('modalidad') ?? ''
  );

  useEffect(() => {
    setTab(location.pathname === '/mis-ofertas' ? 'mine' : initialTab);
  }, [location.pathname, initialTab]);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setSelectedLocation(searchParams.get('ubicacion') ?? '');
    setSelectedModality(searchParams.get('modalidad') ?? '');
  }, [searchParams]);

  const availableLocations = useMemo(() => {
    const unique = new Set(jobs.map((j) => j.location));
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'es'));
  }, [jobs]);

  const syncQueryParams = (nextQ: string, nextLoc: string, nextMod: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextLoc) params.set('ubicacion', nextLoc);
    if (nextMod) params.set('modalidad', nextMod);
    setSearchParams(params, { replace: true });
  };

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (tab === 'mine') {
        if (!activeUserId || job.ownerId !== activeUserId) return false;
      } else if (job.status !== 'Activa') {
        return false;
      }

      if (selectedLocation && job.location !== selectedLocation) return false;
      if (selectedModality && job.modality !== (selectedModality as JobModality)) return false;

      if (q) {
        const haystack = [
          job.title,
          job.company,
          job.ownerName,
          job.location,
          job.modality,
          job.summary,
          job.description,
          ...job.requirements
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeUserId, jobs, query, selectedLocation, selectedModality, tab]);

  const clearFilters = () => {
    setQuery('');
    setSelectedLocation('');
    setSelectedModality('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  return (
    <div className="stack-md">
      <section className="card">
        <div className="card-body stack-md">
          <div className="card-header-row">
            <div>
              <h1 style={{ margin: 0, fontSize: '1.45rem' }}>
                <Briefcase size={22} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
                {tab === 'mine' ? 'Mis ofertas publicadas' : 'Ofertas de empleo'}
              </h1>
              <p className="muted small" style={{ margin: '0.25rem 0 0' }}>
                Explora vacantes activas por texto, ubicación o modalidad de trabajo.
              </p>
            </div>
            {activeUser ? (
              <Link to="/ofertas/nueva" className="btn btn-primary btn-sm">
                <PlusCircle size={15} aria-hidden="true" />
                Publicar nueva oferta
              </Link>
            ) : (
              <Link to="/sesion" className="btn btn-secondary btn-sm">
                Inicia sesión para publicar
              </Link>
            )}
          </div>

          <div className="tabs-row" role="tablist" aria-label="Vista de ofertas">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'all'}
              className={`tab-btn ${tab === 'all' ? 'active' : ''}`}
              onClick={() => setTab('all')}
            >
              Todas las ofertas activas ({jobs.filter((j) => j.status === 'Activa').length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'mine'}
              className={`tab-btn ${tab === 'mine' ? 'active' : ''}`}
              onClick={() => setTab('mine')}
            >
              Mis ofertas publicadas (
              {activeUserId ? jobs.filter((j) => j.ownerId === activeUserId).length : 0})
            </button>
          </div>

          <form
            className="form-row"
            style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr) auto' }}
            onSubmit={(e) => {
              e.preventDefault();
              syncQueryParams(query, selectedLocation, selectedModality);
            }}
          >
            <div className="form-field">
              <label htmlFor="jobs-search-q" className="form-label">
                Buscar por puesto, empresa o requisito
              </label>
              <div style={{ position: 'relative' }}>
                <Search
                  size={16}
                  aria-hidden="true"
                  style={{ position: 'absolute', left: 10, top: 12, color: '#6b7280' }}
                />
                <input
                  id="jobs-search-q"
                  type="search"
                  className="input"
                  style={{ paddingLeft: '2.1rem' }}
                  placeholder="Ej. React, UX, TypeScript..."
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    syncQueryParams(val, selectedLocation, selectedModality);
                  }}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="jobs-filter-location" className="form-label">
                Ubicación
              </label>
              <select
                id="jobs-filter-location"
                className="select"
                value={selectedLocation}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedLocation(val);
                  syncQueryParams(query, val, selectedModality);
                }}
              >
                <option value="">Todas las ubicaciones</option>
                {availableLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="jobs-filter-modality" className="form-label">
                Modalidad
              </label>
              <select
                id="jobs-filter-modality"
                className="select"
                value={selectedModality}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedModality(val);
                  syncQueryParams(query, selectedLocation, val);
                }}
              >
                <option value="">Todas</option>
                <option value="Remoto">Remoto</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Presencial">Presencial</option>
              </select>
            </div>

            <div className="form-field" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={clearFilters}
                disabled={!query && !selectedLocation && !selectedModality}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Limpiar
              </button>
            </div>
          </form>

          <div className="row-wrap small muted" style={{ justifyContent: 'space-between' }}>
            <span>
              <Filter size={14} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Mostrando <strong>{filteredJobs.length}</strong>{' '}
              {filteredJobs.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
        </div>
      </section>

      {tab === 'mine' && !activeUser ? (
        <section className="card empty-state" role="status">
          <h3>Inicia sesión para gestionar tus ofertas</h3>
          <p>Con una sesión activa podrás publicar, editar y retirar tus ofertas de empleo.</p>
          <Link to="/sesion" className="btn btn-primary">
            Iniciar sesión simulado
          </Link>
        </section>
      ) : filteredJobs.length === 0 ? (
        <section className="card empty-state" role="status">
          <h3>
            {tab === 'mine'
              ? 'Aún no has publicado ofertas'
              : 'No se encontraron ofertas con esos criterios'}
          </h3>
          <p>
            {tab === 'mine'
              ? 'Crea tu primera oportunidad laboral para recibir postulaciones.'
              : 'Prueba modificando el texto de búsqueda, la ubicación o la modalidad.'}
          </p>
          <div className="row-wrap" style={{ justifyContent: 'center', marginTop: '0.75rem' }}>
            {(query || selectedLocation || selectedModality) && (
              <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                Restablecer filtros
              </button>
            )}
            {tab === 'mine' && activeUser && (
              <Link to="/ofertas/nueva" className="btn btn-primary">
                Publicar mi primera oferta
              </Link>
            )}
          </div>
        </section>
      ) : (
        <div className="stack-md">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isOwner={activeUserId === job.ownerId}
              alreadyApplied={hasAppliedToJob(job.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
