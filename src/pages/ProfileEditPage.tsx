import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Plus, Save, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { EducationItem, ExperienceItem, Profile } from '../types/domain';
import { PostalLocationField } from '../components/PostalLocationField';
import { Avatar } from '../components/Avatar';
import { isSupportedEmailAddress } from '../utils/emailValidation';

const PRESET_AVATARS = [
  { label: 'Avatar Azul', url: '/avatars/user-blue.svg' },
  { label: 'Avatar Esmeralda', url: '/avatars/user-teal.svg' }
];

export function ProfileEditPage() {
  const { activeUser, updateProfile, deleteAccount, isBusy } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState(activeUser?.name ?? '');
  const [headline, setHeadline] = useState(activeUser?.headline ?? '');
  const [location, setLocation] = useState(activeUser?.location ?? '');
  const [countryCode, setCountryCode] = useState(activeUser?.countryCode ?? '');
  const [demoEmail, setDemoEmail] = useState(activeUser?.demoEmail ?? '');
  const [avatarUrl, setAvatarUrl] = useState(activeUser?.avatarUrl ?? '/avatars/user-blue.svg');
  const [openToWork, setOpenToWork] = useState(activeUser?.openToWork ?? false);
  const [summary, setSummary] = useState(activeUser?.summary ?? '');
  const [experience, setExperience] = useState<ExperienceItem[]>(activeUser?.experience ?? []);
  const [education, setEducation] = useState<EducationItem[]>(activeUser?.education ?? []);
  const [skills, setSkills] = useState<string[]>(activeUser?.skills ?? []);
  const [newSkill, setNewSkill] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [avatarError, setAvatarError] = useState<string | null>(null);

  useEffect(() => {
    if (activeUser) {
      setName(activeUser.name);
      setHeadline(activeUser.headline);
      setLocation('');
      setCountryCode(activeUser.countryCode ?? '');
      setDemoEmail(activeUser.demoEmail);
      setAvatarUrl(activeUser.avatarUrl);
      setOpenToWork(activeUser.openToWork);
      setSummary(activeUser.summary);
      setExperience(activeUser.experience);
      setEducation(activeUser.education);
      setSkills(activeUser.skills);
      setErrors({});
    }
  }, [activeUser]);

  if (!activeUser) {
    return (
      <section className="card empty-state" role="alert">
        <h1>Inicia sesión para editar tu perfil</h1>
        <p>Debes seleccionar un usuario activo antes de modificar la información del perfil.</p>
        <Link to="/sesion" className="btn btn-primary">
          Ir a inicio de sesión simulado
        </Link>
      </section>
    );
  }

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAvatarError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'].includes(file.type)) {
      setAvatarError('Selecciona una imagen PNG, JPG, SVG o WEBP.');
      return;
    }
    if (file.size > 800 * 1024) {
      setAvatarError('La fotografía debe pesar menos de 800 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      {
        id: `exp-${Date.now().toString(36)}`,
        role: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ''
      }
    ]);
  };

  const updateExperienceItem = (idx: number, patch: Partial<ExperienceItem>) => {
    setExperience((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const removeExperience = (idx: number) => {
    setExperience((prev) => prev.filter((_, i) => i !== idx));
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        id: `edu-${Date.now().toString(36)}`,
        degree: '',
        institution: '',
        startYear: '',
        endYear: '',
        description: ''
      }
    ]);
  };

  const updateEducationItem = (idx: number, patch: Partial<EducationItem>) => {
    setEducation((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const removeEducation = (idx: number) => {
    setEducation((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setErrors((prev) => ({ ...prev, skills: 'Esa habilidad ya está agregada.' }));
      return;
    }
    setSkills((prev) => [...prev, trimmed]);
    setNewSkill('');
    setErrors((prev) => {
      const next = { ...prev };
      delete next.skills;
      return next;
    });
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (name.trim().length < 3) {
      next.name = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
    }
    if (headline.trim().length < 5) {
      next.headline = 'Ingresa un titular profesional descriptivo (mínimo 5 caracteres).';
    }
    if (!location.trim() || !countryCode) {
      next.location = 'Selecciona país, región y municipio antes de guardar.';
    }
    if (!isSupportedEmailAddress(demoEmail)) {
      next.demoEmail = 'Ingresa un correo válido de un proveedor admitido (Gmail, Outlook, Hotmail, Yahoo, iCloud o Proton).';
    }
    if (summary.trim().length < 20) {
      next.summary = 'La presentación debe tener al menos 20 caracteres.';
    }
    if (skills.length === 0) {
      next.skills = 'Agrega al menos una habilidad profesional.';
    }

    experience.forEach((exp, idx) => {
      if (!exp.role.trim()) {
        next[`exp-role-${idx}`] = 'Indica el cargo ocupado.';
      }
      if (!exp.company.trim()) {
        next[`exp-company-${idx}`] = 'Indica la empresa o entidad.';
      }
      if (!exp.startDate.trim()) {
        next[`exp-start-${idx}`] = 'Indica la fecha de inicio.';
      }
    });

    education.forEach((edu, idx) => {
      if (!edu.degree.trim()) {
        next[`edu-degree-${idx}`] = 'Indica el título o programa.';
      }
      if (!edu.institution.trim()) {
        next[`edu-inst-${idx}`] = 'Indica la institución educativa.';
      }
    });

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const updated: Profile = {
      ...activeUser,
      name: name.trim(),
      headline: headline.trim(),
      location: location.trim(),
      countryCode,
      demoEmail: demoEmail.trim().toLowerCase(),
      avatarUrl,
      openToWork,
      summary: summary.trim(),
      experience: experience.map((exp) => ({
        ...exp,
        role: exp.role.trim(),
        company: exp.company.trim(),
        location: exp.location.trim(),
        startDate: exp.startDate.trim(),
        endDate: exp.current ? 'Actualidad' : exp.endDate.trim() || 'Actualidad',
        description: exp.description.trim()
      })),
      education: education.map((edu) => ({
        ...edu,
        degree: edu.degree.trim(),
        institution: edu.institution.trim(),
        startYear: edu.startYear.trim(),
        endYear: edu.endYear.trim(),
        description: edu.description.trim()
      })),
      skills
    };

    const result = await updateProfile(updated);
    if (result.ok) {
      navigate(`/perfiles/${activeUser.id}`);
    } else if (result.error) {
      setErrors({ form: result.error });
    }
  };

  return (
    <div style={{ maxWidth: 860, margin: '0 auto' }}>
      <form className="stack-md" onSubmit={handleSubmit} noValidate>
        <section className="card">
          <div className="card-body stack-md">
            <div className="card-header-row">
              <div>
                <h1 style={{ margin: 0, fontSize: '1.45rem' }}>Editar perfil profesional</h1>
                <p className="small muted" style={{ margin: '0.25rem 0 0' }}>
                  Los cambios se reflejarán en tu perfil público y se conservarán al recargar.
                </p>
              </div>
              <Link to={`/perfiles/${activeUser.id}`} className="btn btn-ghost btn-sm">
                Cancelar
              </Link>
            </div>

            {errors.form && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>{errors.form}</span>
              </div>
            )}

            {Object.keys(errors).length > 0 && !errors.form && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>Revisa los campos marcados antes de guardar tu perfil.</span>
              </div>
            )}

            {/* Fotografía */}
            <div className="form-field">
              <span className="form-label">Fotografía de perfil</span>
              <div className="row-wrap">
                <Avatar src={avatarUrl} name={name || 'Vista previa de perfil'} size={72} />
                <div className="stack-sm">
                  <div className="row-wrap">
                    {PRESET_AVATARS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        className={`btn btn-sm ${avatarUrl === preset.url ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => {
                          setAvatarUrl(preset.url);
                          setAvatarError(null);
                        }}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <label className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                    <Upload size={14} aria-hidden="true" />
                    Subir imagen propia
                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg,.svg,.webp"
                      className="sr-only"
                      onChange={handleAvatarUpload}
                    />
                  </label>
                  {avatarError && (
                    <span className="field-error" role="alert">
                      {avatarError}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="prof-name" className="form-label">
                  Nombre completo *
                </label>
                <input
                  id="prof-name"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-prof-name' : undefined}
                />
                {errors.name && (
                  <span id="err-prof-name" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <PostalLocationField value={location} onChange={setLocation} country={countryCode} onCountryChange={setCountryCode} label="Dónde vives, trabajas o está tu empresa" error={errors.location} />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="prof-headline" className="form-label">
                  Titular profesional *
                </label>
                <input
                  id="prof-headline"
                  className="input"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  aria-invalid={Boolean(errors.headline)}
                  aria-describedby={errors.headline ? 'err-prof-headline' : undefined}
                />
                {errors.headline && (
                  <span id="err-prof-headline" className="field-error" role="alert">
                    {errors.headline}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="prof-email" className="form-label">
                  Correo de la cuenta y de contacto *
                </label>
                <input
                  id="prof-email"
                  type="email"
                  className="input"
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  aria-invalid={Boolean(errors.demoEmail)}
                  aria-describedby={errors.demoEmail ? 'err-prof-email' : undefined}
                />
                {errors.demoEmail && (
                  <span id="err-prof-email" className="field-error" role="alert">
                    {errors.demoEmail}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="prof-summary" className="form-label">
                Presentación profesional *
              </label>
              <textarea
                id="prof-summary"
                rows={4}
                className="textarea"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                aria-invalid={Boolean(errors.summary)}
                aria-describedby={errors.summary ? 'err-prof-summary' : undefined}
              />
              {errors.summary && (
                <span id="err-prof-summary" className="field-error" role="alert">
                  {errors.summary}
                </span>
              )}
            </div>

            <label className="row-wrap" style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={openToWork}
                onChange={(e) => setOpenToWork(e.target.checked)}
              />
              <span>Mostrar insignia &ldquo;Disponible para oportunidades&rdquo;</span>
            </label>
          </div>
        </section>

        {/* Experiencia */}
        <section className="card">
          <div className="card-body stack-md">
            <div className="card-header-row">
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Experiencia profesional</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addExperience}>
                <Plus size={15} aria-hidden="true" />
                Agregar experiencia
              </button>
            </div>

            {experience.map((exp, idx) => (
              <div
                key={exp.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.9rem'
                }}
                className="form-stack"
              >
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <strong>Experiencia #{idx + 1}</strong>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeExperience(idx)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Quitar
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`exp-role-${idx}`} className="form-label">
                      Cargo *
                    </label>
                    <input
                      id={`exp-role-${idx}`}
                      className="input"
                      value={exp.role}
                      onChange={(e) => updateExperienceItem(idx, { role: e.target.value })}
                      aria-invalid={Boolean(errors[`exp-role-${idx}`])}
                      aria-describedby={errors[`exp-role-${idx}`] ? `err-exp-role-${idx}` : undefined}
                    />
                    {errors[`exp-role-${idx}`] && (
                      <span id={`err-exp-role-${idx}`} className="field-error" role="alert">
                        {errors[`exp-role-${idx}`]}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor={`exp-company-${idx}`} className="form-label">
                      Empresa *
                    </label>
                    <input
                      id={`exp-company-${idx}`}
                      className="input"
                      value={exp.company}
                      onChange={(e) => updateExperienceItem(idx, { company: e.target.value })}
                      aria-invalid={Boolean(errors[`exp-company-${idx}`])}
                      aria-describedby={errors[`exp-company-${idx}`] ? `err-exp-company-${idx}` : undefined}
                    />
                    {errors[`exp-company-${idx}`] && (
                      <span id={`err-exp-company-${idx}`} className="field-error" role="alert">
                        {errors[`exp-company-${idx}`]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor={`exp-location-${idx}`} className="form-label">
                    Ubicación / Modalidad
                  </label>
                  <input
                    id={`exp-location-${idx}`}
                    className="input"
                    placeholder="Ej. Madrid · Híbrido"
                    value={exp.location}
                    onChange={(e) => updateExperienceItem(idx, { location: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`exp-start-${idx}`} className="form-label">
                      Inicio *
                    </label>
                    <input
                      id={`exp-start-${idx}`}
                      className="input"
                      placeholder="Ej. Mar 2023"
                      value={exp.startDate}
                      onChange={(e) => updateExperienceItem(idx, { startDate: e.target.value })}
                      aria-invalid={Boolean(errors[`exp-start-${idx}`])}
                      aria-describedby={errors[`exp-start-${idx}`] ? `err-exp-start-${idx}` : undefined}
                    />
                    {errors[`exp-start-${idx}`] && (
                      <span id={`err-exp-start-${idx}`} className="field-error" role="alert">
                        {errors[`exp-start-${idx}`]}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor={`exp-end-${idx}`} className="form-label">
                      Fin
                    </label>
                    <input
                      id={`exp-end-${idx}`}
                      className="input"
                      placeholder="Ej. Feb 2025"
                      disabled={exp.current}
                      value={exp.current ? 'Actualidad' : exp.endDate}
                      onChange={(e) => updateExperienceItem(idx, { endDate: e.target.value })}
                    />
                    <label className="row-wrap small" style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperienceItem(idx, { current: e.target.checked })}
                      />
                      <span>Cargo actual</span>
                    </label>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor={`exp-desc-${idx}`} className="form-label">
                    Descripción
                  </label>
                  <textarea
                    id={`exp-desc-${idx}`}
                    rows={2}
                    className="textarea"
                    value={exp.description}
                    onChange={(e) => updateExperienceItem(idx, { description: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Formación */}
        <section className="card">
          <div className="card-body stack-md">
            <div className="card-header-row">
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Formación académica</h2>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addEducation}>
                <Plus size={15} aria-hidden="true" />
                Agregar formación
              </button>
            </div>

            {education.map((edu, idx) => (
              <div
                key={edu.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.9rem'
                }}
                className="form-stack"
              >
                <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                  <strong>Formación #{idx + 1}</strong>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => removeEducation(idx)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Quitar
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`edu-degree-${idx}`} className="form-label">
                      Título o programa *
                    </label>
                    <input
                      id={`edu-degree-${idx}`}
                      className="input"
                      value={edu.degree}
                      onChange={(e) => updateEducationItem(idx, { degree: e.target.value })}
                      aria-invalid={Boolean(errors[`edu-degree-${idx}`])}
                      aria-describedby={errors[`edu-degree-${idx}`] ? `err-edu-degree-${idx}` : undefined}
                    />
                    {errors[`edu-degree-${idx}`] && (
                      <span id={`err-edu-degree-${idx}`} className="field-error" role="alert">
                        {errors[`edu-degree-${idx}`]}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor={`edu-inst-${idx}`} className="form-label">
                      Institución *
                    </label>
                    <input
                      id={`edu-inst-${idx}`}
                      className="input"
                      value={edu.institution}
                      onChange={(e) => updateEducationItem(idx, { institution: e.target.value })}
                      aria-invalid={Boolean(errors[`edu-inst-${idx}`])}
                      aria-describedby={errors[`edu-inst-${idx}`] ? `err-edu-inst-${idx}` : undefined}
                    />
                    {errors[`edu-inst-${idx}`] && (
                      <span id={`err-edu-inst-${idx}`} className="field-error" role="alert">
                        {errors[`edu-inst-${idx}`]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`edu-start-${idx}`} className="form-label">
                      Año inicio
                    </label>
                    <input
                      id={`edu-start-${idx}`}
                      className="input"
                      value={edu.startYear}
                      onChange={(e) => updateEducationItem(idx, { startYear: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor={`edu-end-${idx}`} className="form-label">
                      Año fin
                    </label>
                    <input
                      id={`edu-end-${idx}`}
                      className="input"
                      value={edu.endYear}
                      onChange={(e) => updateEducationItem(idx, { endYear: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor={`edu-desc-${idx}`} className="form-label">
                    Descripción / Mención
                  </label>
                  <textarea
                    id={`edu-desc-${idx}`}
                    rows={2}
                    className="textarea"
                    value={edu.description}
                    onChange={(e) => updateEducationItem(idx, { description: e.target.value })}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Habilidades */}
        <section className="card">
          <div className="card-body stack-md">
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Habilidades *</h2>
            <div className="row-wrap">
              <label htmlFor="new-skill-input" className="sr-only">
                Nueva habilidad
              </label>
              <input
                id="new-skill-input"
                className="input"
                style={{ maxWidth: 320 }}
                placeholder="Ej. GraphQL, Kubernetes..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddSkill}>
                <Plus size={14} aria-hidden="true" />
                Agregar habilidad
              </button>
            </div>
            {errors.skills && (
              <span className="field-error" role="alert">
                {errors.skills}
              </span>
            )}
            <ul className="skill-list">
              {skills.map((skill) => (
                <li key={skill} className="skill-chip">
                  <span>{skill}</span>
                  <button
                    type="button"
                    aria-label={`Quitar habilidad ${skill}`}
                    onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      lineHeight: 1,
                      fontWeight: 700
                    }}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
          <Link to={`/perfiles/${activeUser.id}`} className="btn btn-ghost">
            Cancelar
          </Link>
          <button type="submit" className="btn btn-primary" disabled={isBusy}>
            <Save size={16} aria-hidden="true" />
            {isBusy ? 'Guardando cambios...' : 'Guardar cambios del perfil'}
          </button>
        </div>
          <section className="alert alert-warning" aria-labelledby="delete-account-title">
            <div><strong id="delete-account-title">Eliminar cuenta</strong><p className="small" style={{ margin: '0.25rem 0 0' }}>Esta acción elimina tu perfil, tus ofertas publicadas y tus postulaciones. No se puede deshacer.</p></div>
            <button type="button" className="btn btn-danger btn-sm" disabled={isBusy} onClick={async () => { if (window.confirm('¿Eliminar definitivamente tu cuenta y todos los datos asociados? Esta acción no se puede deshacer.')) { const result = await deleteAccount(); if (result.ok) navigate('/sesion'); else window.alert(result.error || 'No se pudo eliminar la cuenta.'); } }}>Eliminar mi cuenta</button>
          </section>
      </form>
    </div>
  );
}