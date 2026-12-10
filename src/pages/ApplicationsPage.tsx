import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatFileSize, openAttachmentInBrowser } from '../services/attachmentDb';
import type { AttachmentMeta } from '../types/domain';

export function ApplicationsPage() {
  const { applications, jobs, activeUser, activeUserId, showToast } = useApp();
  const [openingId, setOpeningId] = useState<string | null>(null);

  if (!activeUser || !activeUserId) {
    return (
      <section className="card empty-state" role="status">
        <h1>Inicia sesión para ver tus postulaciones</h1>
        <p>Cada cuenta registrada conserva su propio historial de postulaciones y documentos adjuntos.</p>
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <Link to="/sesion" className="btn btn-primary">
            Iniciar sesión
          </Link>
          <Link to="/registro" className="btn btn-secondary">
            Crear cuenta
          </Link>
        </div>
      </section>
    );
  }

  const myApplications = applications.filter((a) => a.userId === activeUserId);

  const handleOpenAttachment = async (appId: string, meta: AttachmentMeta) => {
    setOpeningId(appId);
    try {
      const res = await openAttachmentInBrowser(meta);
      if (!res.ok && res.error) {
        showToast('error', res.error);
      }
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <div className="stack-md">
      <section className="card">
        <div className="card-body card-header-row">
          <div>
            <h1 style={{ margin: 0, fontSize: '1.45rem' }}>
              <FileText size={22} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Mis postulaciones
            </h1>
            <p className="small muted" style={{ margin: '0.25rem 0 0' }}>
              Candidaturas enviadas por <strong>{activeUser.name}</strong> y sus archivos adjuntos.
            </p>
          </div>
          <span className="badge badge-brand">{myApplications.length} enviadas</span>
        </div>
      </section>

      {myApplications.length === 0 ? (
        <section className="card empty-state" role="status">
          <h3>Aún no tienes postulaciones registradas</h3>
          <p>Explora las ofertas disponibles y envía tu presentación con tu CV adjunto.</p>
          <Link to="/ofertas" className="btn btn-primary">
            <Briefcase size={16} aria-hidden="true" />
            Explorar ofertas de empleo
          </Link>
        </section>
      ) : (
        <div className="stack-md">
          {myApplications.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            return (
              <article key={app.id} className="card" aria-labelledby={`app-job-${app.id}`}>
                <div className="card-body stack-sm">
                  <div className="card-header-row">
                    <div>
                      <h2 id={`app-job-${app.id}`} style={{ margin: 0, fontSize: '1.15rem' }}>
                        {job ? (
                          <Link to={`/ofertas/${job.id}`} style={{ color: 'var(--text-primary)' }}>
                            {job.title}
                          </Link>
                        ) : (
                          'Oferta no disponible'
                        )}
                      </h2>
                      {job && (
                        <div className="row-wrap small muted" style={{ marginTop: '0.25rem' }}>
                          <strong>{job.company}</strong>
                          <span>·</span>
                          <span className="row-wrap" style={{ gap: '0.25rem' }}>
                            <MapPin size={14} aria-hidden="true" />
                            {job.location}
                          </span>
                          <span>·</span>
                          <span>{job.modality}</span>
                          {job.status === 'Retirada' && (
                            <>
                              <span>·</span>
                              <span className="badge badge-danger">Oferta retirada</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="row-wrap">
                      <span className="badge badge-success">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Confirmada · {app.confirmationCode}
                      </span>
                    </div>
                  </div>

                  <div className="small muted">
                    Enviada el {new Date(app.createdAt).toLocaleString('es-ES')}
                    {app.applicantLocation ? ` · Ubicación indicada: ${app.applicantLocation}` : ''}
                  </div>

                  <div
                    style={{
                      background: 'var(--bg-muted)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.75rem 0.9rem'
                    }}
                  >
                    <div className="small muted" style={{ fontWeight: 700, marginBottom: '0.2rem' }}>
                      Mensaje de presentación:
                    </div>
                    <p style={{ margin: 0, fontSize: '0.93rem' }}>{app.coverMessage}</p>
                  </div>

                  <div className="file-selected-card">
                    <div className="row-wrap" style={{ minWidth: 0 }}>
                      <FileText size={18} aria-hidden="true" color="#0a66c2" />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', wordBreak: 'break-word' }}>
                          {app.attachment.name}
                        </div>
                        <div className="small muted">
                          {formatFileSize(app.attachment.size)} · {app.attachment.type || 'Documento'}
                        </div>
                      </div>
                    </div>

                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        disabled={openingId === app.id}
                        onClick={() => handleOpenAttachment(app.id, app.attachment)}
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        {openingId === app.id ? 'Abriendo...' : 'Abrir archivo adjunto'}
                      </button>
                      {job && (
                        <Link to={`/ofertas/${job.id}`} className="btn btn-ghost btn-sm">
                          Ver oferta
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="alert alert-info">
        <AlertCircle size={18} aria-hidden="true" />
        <span className="small">
          Los archivos adjuntos se almacenan localmente en IndexedDB de tu navegador para que puedas
          volver a abrirlos después de recargar la página.
        </span>
      </div>
    </div>
  );
}
