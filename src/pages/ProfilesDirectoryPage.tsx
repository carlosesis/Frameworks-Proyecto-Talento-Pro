import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { ProfileCard } from '../components/ProfileCard';
import { useApp } from '../context/AppContext';

export function ProfilesDirectoryPage() {
  const { profiles, activeUserId } = useApp();
  const peopleProfiles = profiles.filter((profile) => profile.profileType !== 'company');
  const [query, setQuery] = useState('');

  const filteredProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return peopleProfiles;
    return peopleProfiles.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.headline.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
    );
  }, [peopleProfiles, query]);

  return (
    <div className="stack-md">
      <section className="card">
        <div className="card-body stack-sm">
          <div className="card-header-row">
            <div>
              <h1 style={{ margin: 0, fontSize: '1.45rem' }}>
                <Users size={22} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
                Directorio de perfiles profesionales
              </h1>
              <p className="muted small" style={{ margin: '0.25rem 0 0' }}>
                Cada perfil cuenta con su propia ruta pública generada en servidor (SSR).
              </p>
            </div>
            <span className="badge badge-neutral">{filteredProfiles.length} perfiles</span>
          </div>

          <div className="form-field" style={{ maxWidth: 460 }}>
            <label htmlFor="profiles-search" className="form-label">
              Filtrar por nombre, rol, ubicación o habilidad
            </label>
            <div className="row-wrap">
              <div style={{ position: 'relative', flex: 1 }}>
                <Search
                  size={16}
                  aria-hidden="true"
                  style={{ position: 'absolute', left: 10, top: 12, color: '#6b7280' }}
                />
                <input
                  id="profiles-search"
                  type="search"
                  className="input"
                  style={{ paddingLeft: '2.1rem' }}
                  placeholder="Ej. React, Diseño, Madrid..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              {query && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQuery('')}>
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {filteredProfiles.length === 0 ? (
        <section className="card empty-state" role="status">
          <h3>No hay perfiles que coincidan con &ldquo;{query}&rdquo;</h3>
          <p>Prueba con otra habilidad, ciudad o limpia el filtro de búsqueda.</p>
          <button type="button" className="btn btn-secondary" onClick={() => setQuery('')}>
            Mostrar todos los perfiles
          </button>
        </section>
      ) : (
        <div className="cards-grid">
          {filteredProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isActiveUser={activeUserId === profile.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
