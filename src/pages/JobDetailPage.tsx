import React, { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FileText,
  MapPin,
  Paperclip,
  RefreshCw,
  Send,
  Trash2,
  Upload
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PostalLocationField } from '../components/PostalLocationField';
import { Avatar } from '../components/Avatar';
import {
  formatFileSize,
  openAttachmentInBrowser,
  validateAttachmentFile
} from '../services/attachmentDb';

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const {
    jobs,
    profiles,
    activeUser,
    activeUserId,
    toggleJobStatus,
    submitApplication,
    getUserApplicationForJob,
    isBusy,
    showToast
  } = useApp();

  const job = jobs.find((j) => j.id === id);
  const existingApplication = job ? getUserApplicationForJob(job.id) : undefined;

  const [confirmWithdraw, setConfirmWithdraw] = useState(false);
  const [coverMessage, setCoverMessage] = useState('');
  const [applicantLocation, setApplicantLocation] = useState('');
  const [applicantCountry, setApplicantCountry] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ coverMessage?: string; attachment?: string; location?: string; form?: string }>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!job) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Oferta no encontrada</h1>
        <p>La oportunidad laboral que buscas no existe o fue eliminada.</p>
        <Link to="/ofertas" className="btn btn-primary">
          Volver al listado de ofertas
        </Link>
      </section>
    );
  }

  const isOwner = activeUserId === job.ownerId;
  const ownerProfile = profiles.find((p) => p.id === job.ownerId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateAttachmentFile(file);
    if (validationError) {
      setErrors((prev) => ({ ...prev, attachment: validationError }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setSelectedFile(file);
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePreviewSelectedFile = () => {
    if (!selectedFile) return;
    const blobUrl = URL.createObjectURL(selectedFile);
    const opened = window.open(blobUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = selectedFile.name;
      a.click();
    }
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  };

  const handleOpenSubmittedAttachment = async () => {
    if (!existingApplication) return;
    const res = await openAttachmentInBrowser(existingApplication.attachment);
    if (!res.ok && res.error) {
      showToast('error', res.error);
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { coverMessage?: string; attachment?: string; location?: string; form?: string } = {};

    if (coverMessage.trim().length < 20) {
      nextErrors.coverMessage = 'Escribe un mensaje de presentación de al menos 20 caracteres.';
    }
    if (!applicantLocation || !applicantCountry) {
      nextErrors.location = 'Selecciona país, región y municipio para postularte.';
    }
    if (!selectedFile) {
      nextErrors.attachment = 'Adjunta tu CV o documento de respaldo antes de enviar.';
    } else {
      const fileError = validateAttachmentFile(selectedFile);
      if (fileError) {
        nextErrors.attachment = fileError;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedFile) return;

    const result = await submitApplication(job.id, coverMessage, selectedFile, applicantLocation, applicantCountry, '');
    if (!result.ok && result.error) {
      setErrors({ form: result.error });
    } else if (result.ok) {
      setCoverMessage('');
      setApplicantLocation(''); setApplicantCountry('');
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="stack-md">
      <div>
        <Link to="/ofertas" className="btn btn-ghost btn-sm">
          <ArrowLeft size={15} aria-hidden="true" />
          Volver a ofertas
        </Link>
      </div>

      <div className="two-col-grid">
        {/* Columna principal: Detalle completo de la oferta */}
        <article className="card" aria-labelledby="job-detail-title">
          <div className="card-body stack-md">
            <div className="card-header-row">
              <div>
                <div className="row-wrap" style={{ marginBottom: '0.45rem' }}>
                  <span
                    className={`badge ${
                      job.status === 'Activa' ? 'badge-success' : 'badge-danger'
                    }`}
                  >
                    {job.status === 'Activa' ? 'Oferta activa' : 'Oferta retirada'}
                  </span>
                  <span className="badge badge-brand">{job.modality}</span>
                  {isOwner && <span className="badge badge-warning">Publicada por ti</span>}
                </div>

                <h1 id="job-detail-title" style={{ margin: 0, fontSize: '1.55rem' }}>
                  {job.title}
                </h1>

                <div className="row-wrap muted" style={{ marginTop: '0.4rem' }}>
                  <span className="row-wrap" style={{ gap: '0.3rem' }}>
                    <Building2 size={16} aria-hidden="true" />
                    <strong>{job.company}</strong>
                  </span>
                  <span>·</span>
                  <span className="row-wrap" style={{ gap: '0.3rem' }}>
                    <MapPin size={16} aria-hidden="true" />
                    {job.location}
                  </span>
                  <span>·</span>
                  <span className="row-wrap" style={{ gap: '0.3rem' }}>
                    <Briefcase size={16} aria-hidden="true" />
                    {job.contractType}
                  </span>
                </div>
              </div>
            </div>

            <div className="row-wrap small muted">
              <span className="row-wrap" style={{ gap: '0.25rem' }}>
                <Calendar size={14} aria-hidden="true" />
                Publicada el {new Date(job.createdAt).toLocaleDateString('es-ES')}
              </span>
              <span>·</span>
              <span>Compensación: {job.salaryRange}</span>
              <span>·</span>
              <span>
                Responsable:{' '}
                <Link to={`/perfiles/${job.ownerId}`}>{job.ownerName}</Link>
              </span>
            </div>

            {isOwner && (
              <div
                className="alert alert-warning"
                style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
              >
                <div>
                  <strong>Gestión de tu oferta</strong>
                  <div className="small">
                    Puedes editar la información o {job.status === 'Activa' ? 'retirar' : 'reactivar'} la vacante.
                  </div>
                </div>
                <div className="row-wrap">
                  <Link to={`/ofertas/${job.id}/editar`} className="btn btn-secondary btn-sm">
                    <Edit3 size={14} aria-hidden="true" />
                    Editar oferta
                  </Link>
                  {!confirmWithdraw ? (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => setConfirmWithdraw(true)}
                    >
                      {job.status === 'Activa' ? (
                        <>
                          <Archive size={14} aria-hidden="true" />
                          Retirar oferta
                        </>
                      ) : (
                        <>
                          <RefreshCw size={14} aria-hidden="true" />
                          Reactivar oferta
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        disabled={isBusy}
                        onClick={async () => {
                          await toggleJobStatus(job.id);
                          setConfirmWithdraw(false);
                        }}
                      >
                        Confirmar {job.status === 'Activa' ? 'retiro' : 'reactivación'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setConfirmWithdraw(false)}
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <section aria-labelledby="job-desc-heading" className="stack-sm">
              <h2 id="job-desc-heading" style={{ margin: 0, fontSize: '1.15rem' }}>
                Descripción de la oportunidad
              </h2>
              <p style={{ margin: 0, fontWeight: 600 }}>{job.summary}</p>
              <p style={{ margin: 0, whiteSpace: 'pre-line', color: 'var(--text-secondary)' }}>
                {job.description}
              </p>
            </section>

            <section aria-labelledby="job-req-heading" className="stack-sm">
              <h2 id="job-req-heading" style={{ margin: 0, fontSize: '1.15rem' }}>
                Requisitos
              </h2>
              <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {job.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </section>

            {ownerProfile && (
              <section
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <Avatar src={ownerProfile.avatarUrl} name={ownerProfile.name} size={48} />
                <div>
                  <div className="small muted">Publicado por</div>
                  <Link to={ownerProfile.profileType === 'company' ? `/empresas/${ownerProfile.id.replace('company-','')}` : `/perfiles/${ownerProfile.id}`} style={{ fontWeight: 700 }}>
                    {ownerProfile.name}
                  </Link>
                  <div className="small muted">{ownerProfile.headline}</div>
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Columna derecha: Postulación */}
        <aside aria-label="Postulación a la oferta">
          <section className="card">
            <div className="card-body stack-md">
              <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Postularme a esta oferta</h2>

              {job.status !== 'Activa' ? (
                <div className="alert alert-warning" role="status">
                  <AlertCircle size={18} aria-hidden="true" />
                  <div>
                    <strong>Oferta retirada</strong>
                    <div className="small">
                      Esta oportunidad fue cerrada por su responsable y ya no recibe nuevas postulaciones.
                    </div>
                  </div>
                </div>
              ) : !activeUser ? (
                <div className="stack-sm">
                  <div className="alert alert-info" role="status">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>
                      Inicia sesión con tu cuenta o regístrate para enviar tu candidatura y adjuntar
                      tu CV.
                    </span>
                  </div>
                  <div className="row-wrap">
                    <Link to="/sesion" className="btn btn-primary btn-sm">
                      Iniciar sesión
                    </Link>
                    <Link to="/registro" className="btn btn-secondary btn-sm">
                      Crear cuenta
                    </Link>
                  </div>
                </div>
              ) : isOwner ? (
                <div className="alert alert-info" role="status">
                  <AlertCircle size={18} aria-hidden="true" />
                  <div>
                    <strong>Publicaste esta oferta</strong>
                    <div className="small">
                      Como responsable de la vacante puedes editarla o retirarla desde el panel de
                      gestión.
                    </div>
                  </div>
                </div>
              ) : existingApplication ? (
                <div className="stack-md">
                  <div className="alert alert-success" role="status">
                    <CheckCircle2 size={20} aria-hidden="true" />
                    <div>
                      <strong>Ya te postulaste a esta oferta</strong>
                      <div className="small">
                        Confirmación: <code>{existingApplication.confirmationCode}</code> ·{' '}
                        {new Date(existingApplication.createdAt).toLocaleString('es-ES')}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="small muted" style={{ fontWeight: 700 }}>
                      Mensaje enviado:
                    </div>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.92rem' }}>
                      {existingApplication.coverMessage}
                    </p>
                  </div>

                  <div className="file-selected-card">
                    <div className="row-wrap" style={{ minWidth: 0 }}>
                      <FileText size={18} aria-hidden="true" color="#0a66c2" />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', wordBreak: 'break-word' }}>
                          {existingApplication.attachment.name}
                        </div>
                        <div className="small muted">
                          {formatFileSize(existingApplication.attachment.size)}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleOpenSubmittedAttachment}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Abrir archivo
                    </button>
                  </div>

                  <Link to="/postulaciones" className="btn btn-ghost btn-sm">
                    Ver todas mis postulaciones
                  </Link>
                </div>
              ) : (
                <form className="form-stack" onSubmit={handleApplySubmit} noValidate>
                  <div className="small muted">
                    Postulando como <strong>{activeUser.name}</strong> ({activeUser.demoEmail})
                  </div>

                  {errors.form && (
                    <div className="alert alert-error" role="alert">
                      <AlertCircle size={18} aria-hidden="true" />
                      <span>{errors.form}</span>
                    </div>
                  )}

                  <div className="form-field">
                    <PostalLocationField value={applicantLocation} onChange={setApplicantLocation} country={applicantCountry} onCountryChange={setApplicantCountry} label="Tu ubicación actual" error={errors.location} />
                    <label htmlFor="apply-cover" className="form-label">
                      Mensaje de presentación *
                    </label>
                    <textarea
                      id="apply-cover"
                      rows={5}
                      className="textarea"
                      placeholder="Explica brevemente por qué tu experiencia encaja con esta oportunidad..."
                      value={coverMessage}
                      onChange={(e) => {
                        setCoverMessage(e.target.value);
                        if (errors.coverMessage) {
                          setErrors((prev) => ({ ...prev, coverMessage: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.coverMessage)}
                      aria-describedby={errors.coverMessage ? 'err-apply-cover' : undefined}
                    />
                    {errors.coverMessage && (
                      <span id="err-apply-cover" className="field-error" role="alert">
                        {errors.coverMessage}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="apply-attachment" className="form-label">
                      Archivo adjunto (CV o portafolio) *
                    </label>
                    <div className="file-drop-box stack-sm">
                      <input
                        ref={fileInputRef}
                        id="apply-attachment"
                        type="file"
                        accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                        onChange={handleFileChange}
                        aria-invalid={Boolean(errors.attachment)}
                        aria-describedby="attachment-help err-apply-attachment"
                        className="sr-only"
                      />

                      {!selectedFile ? (
                        <div className="stack-sm">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <Upload size={15} aria-hidden="true" />
                            Seleccionar archivo
                          </button>
                          <span id="attachment-help" className="field-help">
                            Formatos permitidos: PDF, DOC, DOCX, TXT, PNG o JPG. Máximo 2 MB.
                          </span>
                        </div>
                      ) : (
                        <div className="stack-sm">
                          <div className="file-selected-card">
                            <div className="row-wrap" style={{ minWidth: 0 }}>
                              <Paperclip size={16} aria-hidden="true" color="#0a66c2" />
                              <div style={{ minWidth: 0 }}>
                                <div style={{ fontWeight: 700, fontSize: '0.88rem', wordBreak: 'break-word' }}>
                                  {selectedFile.name}
                                </div>
                                <div className="small muted">{formatFileSize(selectedFile.size)}</div>
                              </div>
                            </div>
                          </div>
                          <div className="row-wrap">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={handlePreviewSelectedFile}
                            >
                              <ExternalLink size={14} aria-hidden="true" />
                              Abrir vista previa
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => fileInputRef.current?.click()}
                            >
                              Cambiar archivo
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={handleRemoveFile}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                              Quitar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    {errors.attachment && (
                      <span id="err-apply-attachment" className="field-error" role="alert">
                        {errors.attachment}
                      </span>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={isBusy}>
                    <Send size={16} aria-hidden="true" />
                    {isBusy ? 'Enviando postulación...' : 'Enviar postulación'}
                  </button>
                </form>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
