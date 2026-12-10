import { Link, useParams } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Edit3,
  GraduationCap,
  Mail,
  MapPin,
  PlusCircle
} from 'lucide-react';
import { JobCard } from '../components/JobCard';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export function ProfileDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { profiles, jobs, activeUserId, hasAppliedToJob } = useApp();

  const profile = profiles.find((p) => p.id === id);

  if (!profile) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Perfil no encontrado</h1>
        <p>El perfil profesional solicitado no existe o no está disponible.</p>
        <div className="row-wrap" style={{ justifyContent: 'center', marginTop: '1rem' }}>
          <Link to="/perfiles" className="btn btn-primary">
            Ver directorio de perfiles
          </Link>
          <Link to="/ofertas" className="btn btn-ghost">
            Explorar ofertas
          </Link>
        </div>
      </section>
    );
  }

  const isOwnProfile = Boolean(activeUserId && activeUserId === profile.id && !profile.isPreset);
  const publishedJobs = jobs.filter(
    (j) => j.ownerId === profile.id && (isOwnProfile || j.status === 'Activa')
  );

  return (
    <div className="two-col-grid">
      <div className="stack-md">
        {/* Cabecera del perfil */}
        <article className="card" aria-labelledby="profile-heading">
          <div
            className="profile-cover"
            style={{ background: profile.coverGradient }}
            aria-hidden="true"
          />
          <div className="card-body stack-sm" style={{ paddingTop: 0 }}>
            <div className="card-header-row" style={{ alignItems: 'flex-end' }}>
              <Avatar src={profile.avatarUrl} name={profile.name} size={112} className="profile-avatar-lg" />
              {isOwnProfile && (
                <div className="row-wrap" style={{ marginTop: '0.75rem' }}>
                  <Link to="/perfil/editar" className="btn btn-primary btn-sm">
                    <Edit3 size={15} aria-hidden="true" />
                    Editar perfil
                  </Link>
                  <Link to="/ofertas/nueva" className="btn btn-secondary btn-sm">
                    <PlusCircle size={15} aria-hidden="true" />
                    Publicar oferta
                  </Link>
                </div>
              )}
            </div>

            <div>
              <div className="row-wrap">
                <h1 id="profile-heading" style={{ margin: 0, fontSize: '1.6rem' }}>
                  {profile.name}
                </h1>
                {profile.openToWork && (
                  <span className="badge badge-success">Disponible para oportunidades</span>
                )}
                {isOwnProfile ? (
                  <span className="badge badge-brand">Tu perfil</span>
                ) : (
                  <span className="badge badge-neutral">Perfil público</span>
                )}
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '1.05rem', fontWeight: 500 }}>
                {profile.headline}
              </p>
              {profile.isFictional && <span className="badge badge-neutral" style={{marginTop:'.45rem'}}>Perfil ficticio de demostración</span>}
            </div>

            <div className="row-wrap small muted">
              <span className="row-wrap" style={{ gap: '0.25rem' }}>
                <MapPin size={15} aria-hidden="true" />
                {profile.location}
              </span>
              <span>·</span>
              <span className="row-wrap" style={{ gap: '0.25rem' }}>
                <Mail size={15} aria-hidden="true" />
                {profile.demoEmail}
              </span>
              <span>·</span>
              <strong>{profile.connectionsCount} contactos</strong>
            </div>
          </div>
        </article>

        {/* Acerca de / Presentación */}
        <section className="card" aria-labelledby="about-heading">
          <div className="card-body stack-sm">
            <h2 id="about-heading" style={{ margin: 0, fontSize: '1.18rem' }}>
              Presentación
            </h2>
            <p style={{ margin: 0, whiteSpace: 'pre-line', color: 'var(--text-secondary)' }}>
              {profile.summary}
            </p>
          </div>
        </section>

        {/* Experiencia */}
        <section className="card" aria-labelledby="experience-heading">
          <div className="card-body stack-md">
            <h2 id="experience-heading" style={{ margin: 0, fontSize: '1.18rem' }}>
              <Briefcase size={18} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Experiencia profesional
            </h2>
            {profile.experience.length === 0 ? (
              <p className="muted small" style={{ margin: 0 }}>
                No hay experiencias registradas todavía.
                {isOwnProfile && (
                  <>
                    {' '}
                    <Link to="/perfil/editar">Añade tu experiencia</Link>
                  </>
                )}
              </p>
            ) : (
              <ul className="timeline-list">
                {profile.experience.map((exp) => (
                  <li key={exp.id} className="timeline-item">
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>{exp.role}</div>
                    <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                      {exp.company} {exp.location ? `· ${exp.location}` : ''}
                    </div>
                    <div className="small muted" style={{ margin: '0.15rem 0 0.4rem' }}>
                      {exp.startDate} — {exp.current ? 'Actualidad' : exp.endDate}
                    </div>
                    {exp.description && (
                      <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
                        {exp.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Formación */}
        <section className="card" aria-labelledby="education-heading">
          <div className="card-body stack-md">
            <h2 id="education-heading" style={{ margin: 0, fontSize: '1.18rem' }}>
              <GraduationCap
                size={19}
                aria-hidden="true"
                style={{ verticalAlign: 'text-bottom' }}
              />{' '}
              Formación académica
            </h2>
            {profile.education.length === 0 ? (
              <p className="muted small" style={{ margin: 0 }}>
                No hay formación académica registrada todavía.
                {isOwnProfile && (
                  <>
                    {' '}
                    <Link to="/perfil/editar">Añade tu formación</Link>
                  </>
                )}
              </p>
            ) : (
              <ul className="timeline-list">
                {profile.education.map((edu) => (
                  <li key={edu.id} className="timeline-item">
                    <div style={{ fontWeight: 700 }}>{edu.institution}</div>
                    <div>{edu.degree}</div>
                    <div className="small muted" style={{ margin: '0.15rem 0 0.35rem' }}>
                      {edu.startYear} — {edu.endYear}
                    </div>
                    {edu.description && (
                      <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                        {edu.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Habilidades */}
        <section className="card" aria-labelledby="skills-heading">
          <div className="card-body stack-sm">
            <h2 id="skills-heading" style={{ margin: 0, fontSize: '1.18rem' }}>
              <Award size={18} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Habilidades
            </h2>
            <ul className="skill-list">
              {profile.skills.map((skill) => (
                <li key={skill} className="skill-chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Columna lateral: ofertas publicadas por este perfil */}
      <aside className="stack-md" aria-label="Ofertas publicadas por este perfil">
        <section className="card">
          <div className="card-body stack-sm">
            <h2 style={{ margin: 0, fontSize: '1.05rem' }}>
              Ofertas de {profile.name.split(' ')[0]} ({publishedJobs.length})
            </h2>
            {publishedJobs.length === 0 ? (
              <p className="small muted" style={{ margin: 0 }}>
                Este perfil no tiene ofertas publicadas en este momento.
              </p>
            ) : (
              <div className="stack-sm">
                {publishedJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isOwner={isOwnProfile}
                    alreadyApplied={hasAppliedToJob(job.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </aside>
    </div>
  );
}
