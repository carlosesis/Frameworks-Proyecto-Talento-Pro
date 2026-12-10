import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CheckCircle2,
  FileText,
  LogIn,
  PlusCircle,
  Search,
  Send,
  Server,
  Sparkles,
  UserPlus,
  Users
} from 'lucide-react';
import { JobCard } from '../components/JobCard';
import { useApp } from '../context/AppContext';
import { NETWORK_POSTS } from '../data/networkData';
import { NetworkFeed } from '../components/NetworkFeed';
import { Avatar } from '../components/Avatar';



export function HomePage() {
  const {
    profiles,
    jobs,
    applications,
    activeUser,
    activeUserId,
    hasAppliedToJob
  } = useApp();
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');
  const [feedPosts, setFeedPosts] = useState(NETWORK_POSTS);
  const [postDraft, setPostDraft] = useState('');

  const activeJobs = jobs.filter((j) => j.status === 'Activa');
  const myApps = activeUserId ? applications.filter((a) => a.userId === activeUserId) : [];
  const myJobs = activeUserId ? jobs.filter((j) => j.ownerId === activeUserId) : [];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    navigate(q ? `/ofertas?q=${encodeURIComponent(q)}` : '/ofertas');
  };

  return (
    <div className="home-grid">
      {/* Columna izquierda: cuenta activa o invitación a registrarse */}
      <aside aria-label="Tu cuenta en TalentoPro">
        {activeUser ? (
          <section className="card">
            <div
              className="profile-cover"
              style={{ height: 72, background: activeUser.coverGradient }}
              aria-hidden="true"
            />
            <div className="card-body stack-sm" style={{ paddingTop: 0 }}>
              <Avatar src={activeUser.avatarUrl} name={activeUser.name} size={68} className="profile-avatar-md" />
              <div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>
                  <Link to={`/perfiles/${activeUser.id}`} style={{ color: 'var(--text-primary)' }}>
                    {activeUser.name}
                  </Link>
                </h2>
                <p className="small muted" style={{ margin: '0.25rem 0 0' }}>
                  {activeUser.headline}
                </p>
              </div>
              <div className="small muted">{activeUser.location}</div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '0.75rem',
                  marginTop: '0.25rem'
                }}
                className="stack-sm"
              >
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="small muted">Mis postulaciones</span>
                  <Link to="/postulaciones" style={{ fontWeight: 700 }}>
                    {myApps.length}
                  </Link>
                </div>
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="small muted">Mis ofertas</span>
                  <Link to="/mis-ofertas" style={{ fontWeight: 700 }}>
                    {myJobs.length}
                  </Link>
                </div>
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <span className="small muted">Contactos en la red</span>
                  <strong>{activeUser.connectionsCount}</strong>
                </div>
              </div>

              <div className="stack-sm" style={{ marginTop: '0.5rem' }}>
                <Link to={`/perfiles/${activeUser.id}`} className="btn btn-secondary btn-sm">
                  Ver mi perfil público
                </Link>
                <Link to="/perfil/editar" className="btn btn-ghost btn-sm">
                  Editar mi perfil
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <section className="card">
            <div className="card-body stack-sm">
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Únete a TalentoPro</h2>
              <p className="small muted" style={{ margin: 0 }}>
                Crea tu propia cuenta o inicia sesión para presentar tu perfil profesional, publicar
                ofertas de empleo y postularte con tu CV.
              </p>
              <div className="stack-sm" style={{ marginTop: '0.35rem' }}>
                <Link to="/registro" className="btn btn-primary btn-sm">
                  <UserPlus size={15} aria-hidden="true" />
                  Crear mi cuenta
                </Link>
                <Link to="/sesion" className="btn btn-secondary btn-sm">
                  <LogIn size={15} aria-hidden="true" />
                  Iniciar sesión
                </Link>
              </div>
            </div>
          </section>
        )}
      </aside>

      {/* Columna central: buscador y oportunidades destacadas */}
      <div className="stack-md">
        <section className="card" aria-labelledby="home-hero-title">
          <div className="card-body stack-md">
            <div>
              <span className="badge badge-brand">
                <Sparkles size={13} aria-hidden="true" />
                Red profesional y bolsa de empleo
              </span>
              <h1 id="home-hero-title" style={{ margin: '0.5rem 0 0.3rem', fontSize: '1.5rem' }}>
                Conecta tu talento con nuevas oportunidades
              </h1>
              <p className="muted" style={{ margin: 0 }}>
                Explora perfiles profesionales públicos, busca vacantes y postúlate desde tu propia
                cuenta con documentos adjuntos.
              </p>
            </div>

            <form onSubmit={handleQuickSearch} className="row-wrap" role="search">
              <label htmlFor="home-search-input" className="sr-only">
                Buscar ofertas por puesto, empresa o tecnología
              </label>
              <input
                id="home-search-input"
                className="input"
                style={{ flex: '1 1 240px' }}
                type="search"
                placeholder="Ej. React, UX/UI, Remoto, Madrid..."
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Search size={16} aria-hidden="true" />
                Buscar empleos
              </button>
              {activeUser ? (
                <Link to="/ofertas/nueva" className="btn btn-secondary">
                  <PlusCircle size={16} aria-hidden="true" />
                  Publicar oferta
                </Link>
              ) : (
                <Link to="/registro" className="btn btn-secondary">
                  <UserPlus size={16} aria-hidden="true" />
                  Unirme ahora
                </Link>
              )}
            </form>
          </div>
        </section>

        <section className="stack-sm" aria-labelledby="featured-jobs-heading">
          <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
            <h2 id="featured-jobs-heading" style={{ margin: 0, fontSize: '1.2rem' }}>
              Ofertas destacadas ({activeJobs.length} activas)
            </h2>
            <Link to="/ofertas" className="small" style={{ fontWeight: 700 }}>
              Ver todas las ofertas →
            </Link>
          </div>

          {activeJobs.slice(0, 4).map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isOwner={activeUserId === job.ownerId}
              alreadyApplied={hasAppliedToJob(job.id)}
            />
          ))}
        </section>

        <section className="stack-sm" aria-labelledby="network-feed-heading">
          <div className="row-wrap" style={{justifyContent:'space-between'}}>
            <h2 id="network-feed-heading" style={{margin:0,fontSize:'1.2rem'}}>Actividad de la red</h2>
            <span className="small muted">Publicaciones de empresas y profesionales</span>
          </div>
          {activeUser && <form className="card" onSubmit={e=>{e.preventDefault();const body=postDraft.trim();if(!body)return;setFeedPosts(old=>[{id:`user-post-${Date.now()}`,authorId:activeUser.id,authorName:activeUser.name,authorHeadline:activeUser.headline,avatarUrl:activeUser.avatarUrl,body,createdAt:'Ahora',likes:0,comments:0,tag:'Publicación'},...old]);setPostDraft('');}}>
            <div className="card-body row-wrap" style={{alignItems:'flex-start'}}>
              <Avatar src={activeUser.avatarUrl} name={activeUser.name} size={44}/>
              <div style={{flex:1,minWidth:0}}><label className="sr-only" htmlFor="new-network-post">Crear publicación</label><textarea id="new-network-post" className="textarea" rows={3} placeholder="Comparte una idea, un logro o una oportunidad con tu red..." value={postDraft} onChange={e=>setPostDraft(e.target.value)}/><div className="row-wrap" style={{justifyContent:'flex-end',marginTop:'.5rem'}}><button type="submit" className="btn btn-primary btn-sm" disabled={!postDraft.trim()}><Send size={14}/> Publicar</button></div></div>
            </div>
          </form>}
          <NetworkFeed posts={feedPosts} />
        </section>
      </div>

      {/* Columna derecha: profesionales en la red (solo consulta pública) */}
      <aside className="stack-md" aria-label="Profesionales en la red">
        <section className="card">
          <div className="card-body stack-sm">
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ margin: 0, fontSize: '1rem' }}>
                <Users size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
                Profesionales en la red
              </h2>
              <Link to="/perfiles" className="small">
                Ver todos
              </Link>
            </div>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}
            >
              {profiles.filter((p) => p.profileType !== 'company').slice(0, 5).map((p) => (
                <li
                  key={p.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    borderBottom: '1px solid var(--border)',
                    paddingBottom: '0.65rem'
                  }}
                >
                  <Avatar src={p.avatarUrl} name={p.name} size={40} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Link
                      to={`/perfiles/${p.id}`}
                      style={{ fontWeight: 700, fontSize: '0.9rem', display: 'block' }}
                    >
                      {p.name}
                    </Link>
                    <div
                      className="small muted"
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {p.headline}
                    </div>
                  </div>
                  {activeUserId === p.id && <span className="badge badge-brand">Tú</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card">
          <div className="card-body stack-sm">
            <h2 style={{ margin: 0, fontSize: '1rem' }}>Empresas en la red</h2>
            <p className="small muted" style={{margin:0}}>Explora perfiles de empresa, publicaciones y ofertas de empleo.</p>
            <Link to="/empresas" className="btn btn-secondary btn-sm">Explorar empresas</Link>
            <div className="small muted">Perfiles de demostración · 25 empresas · vacantes de ejemplo</div>
          </div>
        </section>

        <section className="card">
          <div className="card-body stack-sm">
            <h2 style={{ margin: 0, fontSize: '1rem' }}>
              <Server size={16} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Arquitectura de la red
            </h2>
            <ul
              className="small muted"
              style={{
                margin: 0,
                paddingLeft: '1.1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem'
              }}
            >
              <li>
                <CheckCircle2 size={13} aria-hidden="true" /> Perfiles y ofertas renderizados en
                servidor (SSR)
              </li>
              <li>
                <Briefcase size={13} aria-hidden="true" /> Cuentas personales independientes con
                persistencia
              </li>
              <li>
                <FileText size={13} aria-hidden="true" /> Postulaciones con CV guardado en
                IndexedDB
              </li>
            </ul>
          </div>
        </section>
      </aside>
    </div>
  );
}
