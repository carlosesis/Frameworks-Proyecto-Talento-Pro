import { Link } from 'react-router-dom';
import { Briefcase, Building2, CheckCircle2, Edit3, MapPin } from 'lucide-react';
import type { JobOffer } from '../types/domain';

interface JobCardProps {
  job: JobOffer;
  isOwner: boolean;
  alreadyApplied: boolean;
}

export function JobCard({ job, isOwner, alreadyApplied }: JobCardProps) {
  return (
    <article className="card" aria-labelledby={`job-title-${job.id}`}>
      <div className="card-body stack-sm">
        <div className="card-header-row">
          <div>
            <h3 id={`job-title-${job.id}`} style={{ margin: 0, fontSize: '1.1rem' }}>
              <Link to={`/ofertas/${job.id}`} style={{ color: 'var(--text-primary)' }}>
                {job.title}
              </Link>
            </h3>
            <div className="row-wrap small muted" style={{ marginTop: '0.3rem' }}>
              <span className="row-wrap" style={{ gap: '0.25rem' }}>
                <Building2 size={14} aria-hidden="true" />
                <strong>{job.company}</strong>
              </span>
              <span>·</span>
              <span>
                Responsable:{' '}
                <Link to={job.ownerId.startsWith('company-') ? `/empresas/${job.ownerId.slice('company-'.length)}` : `/perfiles/${job.ownerId}`}>{job.ownerName}</Link>
              </span>
            </div>
          </div>

          <div className="row-wrap">
            <span
              className={`badge ${
                job.status === 'Activa' ? 'badge-brand' : 'badge-danger'
              }`}
            >
              {job.status}
            </span>
            {alreadyApplied && (
              <span className="badge badge-success">
                <CheckCircle2 size={13} aria-hidden="true" />
                Postulado
              </span>
            )}
            {isOwner && <span className="badge badge-warning">Tu oferta</span>}
          </div>
        </div>

        <div className="row-wrap small muted">
          <span className="row-wrap" style={{ gap: '0.25rem' }}>
            <MapPin size={14} aria-hidden="true" />
            {job.location}
          </span>
          <span>·</span>
          <span className="row-wrap" style={{ gap: '0.25rem' }}>
            <Briefcase size={14} aria-hidden="true" />
            {job.modality}
          </span>
          <span>·</span>
          <span>{job.contractType}</span>
        </div>

        <p style={{ margin: '0.3rem 0 0', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
          {job.summary}
        </p>

        <div className="row-wrap" style={{ justifyContent: 'space-between', marginTop: '0.5rem' }}>
          <span className="small muted">{job.salaryRange}</span>
          <div className="row-wrap">
            {isOwner && (
              <Link to={`/ofertas/${job.id}/editar`} className="btn btn-ghost btn-sm">
                <Edit3 size={14} aria-hidden="true" />
                Editar
              </Link>
            )}
            <Link to={`/ofertas/${job.id}`} className="btn btn-secondary btn-sm">
              Ver detalle
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
