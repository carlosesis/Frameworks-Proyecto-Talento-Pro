import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, Plus, Save, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { JobModality } from '../types/domain';
import { PostalLocationField } from '../components/PostalLocationField';

export function JobFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id } = useParams<{ id: string }>();
  const { jobs, activeUser, createJob, updateJob, isBusy } = useApp();
  const navigate = useNavigate();

  const existingJob = mode === 'edit' ? jobs.find((j) => j.id === id) : undefined;

  const [title, setTitle] = useState(existingJob?.title ?? '');
  const [company, setCompany] = useState(existingJob?.company ?? '');
  const [location, setLocation] = useState(existingJob?.location ?? '');
  const [countryCode, setCountryCode] = useState('');
  const [modality, setModality] = useState<JobModality>(existingJob?.modality ?? 'Híbrido');
  const [contractType, setContractType] = useState(
    existingJob?.contractType ?? 'Jornada completa · Indefinido'
  );
  const [salaryRange, setSalaryRange] = useState(existingJob?.salaryRange ?? '');
  const [summary, setSummary] = useState(existingJob?.summary ?? '');
  const [description, setDescription] = useState(existingJob?.description ?? '');
  const [requirements, setRequirements] = useState<string[]>(
    existingJob?.requirements ?? ['']
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (mode === 'edit' && existingJob) {
      setTitle(existingJob.title);
      setCompany(existingJob.company);
      setLocation('');
      setCountryCode('');
      setModality(existingJob.modality);
      setContractType(existingJob.contractType);
      setSalaryRange(existingJob.salaryRange);
      setSummary(existingJob.summary);
      setDescription(existingJob.description);
      setRequirements(existingJob.requirements.length ? existingJob.requirements : ['']);
    }
  }, [existingJob, mode]);

  if (!activeUser) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Inicia sesión para publicar o editar ofertas</h1>
        <p>Solo los usuarios registrados con sesión activa pueden gestionar ofertas de empleo.</p>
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

  if (mode === 'edit' && !existingJob) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Oferta no encontrada</h1>
        <p>La oferta que intentas editar no existe.</p>
        <Link to="/ofertas" className="btn btn-primary">
          Volver a ofertas
        </Link>
      </section>
    );
  }

  if (mode === 'edit' && existingJob && existingJob.ownerId !== activeUser.id) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Sin permisos para editar</h1>
        <p>Solo el responsable ({existingJob.ownerName}) puede editar esta oferta.</p>
        <Link to={`/ofertas/${existingJob.id}`} className="btn btn-primary">
          Volver al detalle de la oferta
        </Link>
      </section>
    );
  }

  const updateRequirement = (idx: number, val: string) => {
    setRequirements((prev) => prev.map((r, i) => (i === idx ? val : r)));
  };

  const addRequirement = () => {
    setRequirements((prev) => [...prev, '']);
  };

  const removeRequirement = (idx: number) => {
    setRequirements((prev) => prev.filter((_, i) => i !== idx));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (title.trim().length < 4) {
      next.title = 'El título debe tener al menos 4 caracteres.';
    }
    if (company.trim().length < 2) {
      next.company = 'Indica la empresa o responsable de la oferta.';
    }
    if (!location.trim() || !countryCode) {
      next.location = 'Selecciona país, región y municipio.';
    }
    if (summary.trim().length < 20) {
      next.summary = 'La descripción resumida debe tener al menos 20 caracteres.';
    }
    if (description.trim().length < 30) {
      next.description = 'La descripción completa debe tener al menos 30 caracteres.';
    }
    const cleanReqs = requirements.map((r) => r.trim()).filter(Boolean);
    if (cleanReqs.length === 0) {
      next.requirements = 'Agrega al menos un requisito para el puesto.';
    }
    return { next, cleanReqs };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { next, cleanReqs } = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      title,
      company,
      location,
      countryCode,
      modality,
      contractType,
      salaryRange,
      summary,
      description,
      requirements: cleanReqs
    };

    const result =
      mode === 'create'
        ? await createJob(payload)
        : await updateJob(existingJob!.id, payload);

    if (result.ok && result.job) {
      navigate(`/ofertas/${result.job.id}`);
    } else if (result.error) {
      setErrors({ form: result.error });
    }
  };

  return (
    <div style={{ maxWidth: 820, margin: '0 auto' }}>
      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="card-body form-stack">
          <div className="card-header-row">
            <div>
              <h1 style={{ margin: 0, fontSize: '1.45rem' }}>
                {mode === 'create' ? 'Publicar nueva oferta de empleo' : 'Editar oferta de empleo'}
              </h1>
              <p className="small muted" style={{ margin: '0.25rem 0 0' }}>
                Responsable activo: <strong>{activeUser.name}</strong>
              </p>
            </div>
            <Link
              to={mode === 'edit' && existingJob ? `/ofertas/${existingJob.id}` : '/ofertas'}
              className="btn btn-ghost btn-sm"
            >
              Cancelar
            </Link>
          </div>

          {errors.form && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{errors.form}</span>
            </div>
          )}

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="job-title" className="form-label">
                Título del puesto *
              </label>
              <input
                id="job-title"
                className="input"
                placeholder="Ej. Desarrollador/a React Senior"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'err-job-title' : undefined}
              />
              {errors.title && (
                <span id="err-job-title" className="field-error" role="alert">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="job-company" className="form-label">
                Empresa o responsable *
              </label>
              <input
                id="job-company"
                className="input"
                placeholder="Ej. Horizonte Cloud"
                value={company}
                list="real-company-options"
                onChange={(e) => setCompany(e.target.value)}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'err-job-company' : undefined}
              />
              <datalist id="real-company-options">
                {['Microsoft','Google','Alphabet','Apple','Amazon','NVIDIA','Meta','IBM','Salesforce','Adobe','Netflix','Uber','Airbnb','Tesla','SpaceX','OpenAI','LinkedIn','Samsung','Oracle','Spotify'].map(name => <option key={name} value={name} />)}
              </datalist>
              {errors.company && (
                <span id="err-job-company" className="field-error" role="alert">
                  {errors.company}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <PostalLocationField value={location} onChange={setLocation} country={countryCode} onCountryChange={setCountryCode} label="Ubicación de la empresa / puesto" error={errors.location} />

            <div className="form-field">
              <label htmlFor="job-modality" className="form-label">
                Modalidad *
              </label>
              <select
                id="job-modality"
                className="select"
                value={modality}
                onChange={(e) => setModality(e.target.value as JobModality)}
              >
                <option value="Remoto">Remoto</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Presencial">Presencial</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="job-contract" className="form-label">
                Tipo de contrato
              </label>
              <input
                id="job-contract"
                className="input"
                value={contractType}
                onChange={(e) => setContractType(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="job-salary" className="form-label">
                Rango salarial (demo)
              </label>
              <input
                id="job-salary"
                className="input"
                placeholder="Ej. 45.000 € - 55.000 € / año (demo)"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="job-summary" className="form-label">
              Descripción resumida (se muestra en el listado) *
            </label>
            <textarea
              id="job-summary"
              rows={2}
              className="textarea"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              aria-invalid={Boolean(errors.summary)}
              aria-describedby={errors.summary ? 'err-job-summary' : undefined}
            />
            {errors.summary && (
              <span id="err-job-summary" className="field-error" role="alert">
                {errors.summary}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="job-description" className="form-label">
              Descripción completa de la oferta *
            </label>
            <textarea
              id="job-description"
              rows={5}
              className="textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? 'err-job-description' : undefined}
            />
            {errors.description && (
              <span id="err-job-description" className="field-error" role="alert">
                {errors.description}
              </span>
            )}
          </div>

          <div className="form-field">
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <span className="form-label">Requisitos del puesto *</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addRequirement}>
                <Plus size={14} aria-hidden="true" />
                Agregar requisito
              </button>
            </div>
            <div className="stack-sm">
              {requirements.map((req, idx) => (
                <div key={idx} className="row-wrap">
                  <label htmlFor={`job-req-${idx}`} className="sr-only">
                    Requisito {idx + 1}
                  </label>
                  <input
                    id={`job-req-${idx}`}
                    className="input"
                    style={{ flex: 1 }}
                    placeholder={`Requisito ${idx + 1}`}
                    value={req}
                    onChange={(e) => updateRequirement(idx, e.target.value)}
                  />
                  {requirements.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      aria-label={`Eliminar requisito ${idx + 1}`}
                      onClick={() => removeRequirement(idx)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {errors.requirements && (
              <span className="field-error" role="alert">
                {errors.requirements}
              </span>
            )}
          </div>

          <div className="row-wrap" style={{ justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={isBusy}>
              <Save size={16} aria-hidden="true" />
              {isBusy
                ? 'Guardando...'
                : mode === 'create'
                  ? 'Publicar oferta'
                  : 'Guardar cambios'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
