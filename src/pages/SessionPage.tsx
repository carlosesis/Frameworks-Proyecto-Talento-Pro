import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  ShieldAlert,
  Upload,
  UserPlus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isSupportedEmailAddress, isValidEmailFormat, EMAIL_PROVIDER_HINT } from '../utils/emailValidation';
import { PostalLocationField } from '../components/PostalLocationField';
import { Avatar } from '../components/Avatar';

const USER_AVATARS = [
  { label: 'Avatar Azul', url: '/avatars/user-blue.svg' },
  { label: 'Avatar Esmeralda', url: '/avatars/user-teal.svg' }
];

const PROFESSIONAL_ROLES = [
  'Estudiante',
  'Desarrollador/a',
  'Diseñador/a',
  'Ingeniero/a',
  'Profesional',
  'Reclutador/a',
  'Emprendedor/a',
  'Analista de datos',
  'Docente',
  'Otro'
];




export function SessionPage({ initialTab = 'login' }: { initialTab?: 'login' | 'register' }) {
  const {
    activeUser,
    accounts,
    profiles,
    loginWithCredentials,
    registerAccount,
    resetPasswordForEmail,
    logout,
    isBusy
  } = useApp();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryPassword, setRecoveryPassword] = useState('');
  const [recoveryMessage, setRecoveryMessage] = useState('');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginErrors, setLoginErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regHeadline, setRegHeadline] = useState('Estudiante');
  const [regLocation, setRegLocation] = useState('');
  const [regCountry, setRegCountry] = useState('');
  const [regSummary, setRegSummary] = useState('');
  const [regSkills, setRegSkills] = useState('React, TypeScript, Trabajo en equipo');
  const [regAvatar, setRegAvatar] = useState('/avatars/user-blue.svg');
  const [showRegPass, setShowRegPass] = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  const ownRegisteredProfiles = accounts
    .map((acc) => {
      const p = profiles.find((prof) => prof.id === acc.userId);
      return p ? { email: acc.email, name: p.name, avatarUrl: p.avatarUrl, id: p.id } : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'].includes(file.type)) {
      setRegErrors((prev) => ({
        ...prev,
        avatar: 'Selecciona una imagen PNG, JPG, SVG o WEBP.'
      }));
      return;
    }
    if (file.size > 800 * 1024) {
      setRegErrors((prev) => ({
        ...prev,
        avatar: 'La imagen debe pesar menos de 800 KB.'
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRegAvatar(reader.result);
        setRegErrors((prev) => {
          const next = { ...prev };
          delete next.avatar;
          return next;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string; form?: string } = {};

    if (!isValidEmailFormat(loginEmail)) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (!loginPassword) {
      nextErrors.password = 'Ingresa tu contraseña.';
    }

    setLoginErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = await loginWithCredentials(loginEmail, loginPassword);
    if (result.ok && result.profile) {
      navigate(`/perfiles/${result.profile.id}`);
    } else if (result.error) {
      setLoginErrors({ form: result.error });
    }
  };

  const handleRecoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryMessage('');
    if (!isSupportedEmailAddress(recoveryEmail)) {
      setRecoveryMessage('Introduce un correo de un proveedor compatible, como Gmail, Hotmail u Outlook.');
      return;
    }
    if (recoveryPassword.length < 8) {
      setRecoveryMessage('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    const result = await resetPasswordForEmail(recoveryEmail, recoveryPassword);
    setRecoveryMessage(result.ok
      ? 'Contraseña actualizada en esta demostración. Ya puedes iniciar sesión.'
      : (result.error || 'No se pudo recuperar la cuenta.'));
    if (result.ok) {
      setLoginEmail(recoveryEmail.trim().toLowerCase());
      setLoginPassword('');
      setShowRecovery(false);
      setRecoveryPassword('');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};

    if (regName.trim().length < 3) {
      next.name = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
    }
    if (!isSupportedEmailAddress(regEmail)) {
      next.email = EMAIL_PROVIDER_HINT;
    }
    if (regPassword.length < 6) {
      next.password = 'La contraseña debe tener al menos 6 caracteres.';
    }
    if (regConfirm !== regPassword) {
      next.confirm = 'Las contraseñas no coinciden.';
    }
    if (regHeadline.trim().length < 4) {
      next.headline = 'Ingresa tu titular o especialidad profesional.';
    }
    if (!regLocation.trim() || !regCountry) {
      next.location = 'Selecciona país, región y municipio antes de registrarte.';
    }

    setRegErrors(next);
    if (Object.keys(next).length > 0) return;

    const parsedSkills = regSkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const result = await registerAccount({
      name: regName,
      email: regEmail,
      password: regPassword,
      headline: regHeadline,
      location: regLocation,
      countryCode: regCountry,
      avatarUrl: regAvatar,
      summary: regSummary,
      skills: parsedSkills
    });

    if (result.ok && result.profile) {
      navigate(`/perfiles/${result.profile.id}`);
    } else if (result.error) {
      setRegErrors({ form: result.error });
    }
  };

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }} className="stack-md">
      <section className="card">
        <div className="card-body stack-md">
          <div className="card-header-row">
            <div>
              <h1 style={{ margin: 0, fontSize: '1.45rem' }}>
                {tab === 'login' ? 'Iniciar sesión en TalentoPro' : 'Crear tu cuenta profesional'}
              </h1>
              <p className="small muted" style={{ margin: '0.25rem 0 0' }}>
                Accede con tu propia cuenta para editar tu perfil, publicar vacantes y postularte.
              </p>
            </div>
            {activeUser && (
              <button type="button" className="btn btn-danger btn-sm" onClick={logout}>
                <LogOut size={15} aria-hidden="true" />
                Cerrar sesión
              </button>
            )}
          </div>

          <div className="alert alert-info">
            <ShieldAlert size={18} aria-hidden="true" />
            <span className="small">
              <strong>Cuenta personal de demostración:</strong> utiliza una dirección de correo válida de Gmail, Hotmail, Outlook, Yahoo u otro proveedor. Se valida el formato, pero esta versión no confirma el acceso al buzón. Los perfiles predeterminados son solo de consulta pública.
            </span>
          </div>

          {activeUser && (
            <div className="alert alert-success">
              <CheckCircle2 size={18} aria-hidden="true" />
              <div>
                <strong>Sesión activa:</strong> {activeUser.name} ({activeUser.demoEmail}) ·{' '}
                <Link to={`/perfiles/${activeUser.id}`}>Ir a mi perfil</Link>
              </div>
            </div>
          )}

          {showRecovery && (
            <form className="form-stack card" style={{ padding: '1rem', background: 'var(--surface-soft)' }} onSubmit={handleRecoverySubmit}>
              <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Recuperar contraseña</h2>
              <p className="small muted">Esta versión funciona como demostración local: puedes actualizar la contraseña desde aquí, pero todavía no envía un enlace ni un código al correo para verificar que la cuenta te pertenece.</p>
              <label className="form-field">
                <span className="form-label">Correo de la cuenta</span>
                <input className="input" type="email" value={recoveryEmail} onChange={(e) => setRecoveryEmail(e.target.value)} placeholder="tu.correo@gmail.com" required />
              </label>
              <label className="form-field">
                <span className="form-label">Nueva contraseña</span>
                <input className="input" type="password" minLength={8} value={recoveryPassword} onChange={(e) => setRecoveryPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required />
              </label>
              {recoveryMessage && <div className="alert alert-info" role="status">{recoveryMessage}</div>}
              <div className="row-wrap">
                <button type="submit" className="btn btn-primary" disabled={isBusy}>Actualizar contraseña</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowRecovery(false)}>Cancelar</button>
              </div>
            </form>
          )}

          <div className="tabs-row" role="tablist" aria-label="Tipo de acceso">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              className={`tab-btn ${tab === 'login' ? 'active' : ''}`}
              onClick={() => setTab('login')}
            >
              <LogIn size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Iniciar sesión
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              className={`tab-btn ${tab === 'register' ? 'active' : ''}`}
              onClick={() => setTab('register')}
            >
              <UserPlus size={15} aria-hidden="true" style={{ verticalAlign: 'text-bottom' }} />{' '}
              Crear cuenta nueva
            </button>
          </div>

          {tab === 'login' ? (
            <form className="form-stack" onSubmit={handleLoginSubmit} noValidate>
              {loginErrors.form && (
                <div className="alert alert-error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{loginErrors.form}</span>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="login-email" className="form-label">
                  Correo electrónico *
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="input"
                  autoComplete="email"
                  placeholder="tu.nombre@correo.com"
                  value={loginEmail}
                  onChange={(e) => {
                    setLoginEmail(e.target.value);
                    setLoginErrors((prev) => ({ ...prev, email: undefined, form: undefined }));
                  }}
                  aria-invalid={Boolean(loginErrors.email)}
                  aria-describedby={loginErrors.email ? 'err-login-email' : undefined}
                />
                {loginErrors.email && (
                  <span id="err-login-email" className="field-error" role="alert">
                    {loginErrors.email}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="login-password" className="form-label">
                  Contraseña *
                </label>
                <div className="row-wrap" style={{ gap: '0.4rem' }}>
                  <input
                    id="login-password"
                    type={showLoginPass ? 'text' : 'password'}
                    className="input"
                    style={{ flex: 1 }}
                    autoComplete="current-password"
                    placeholder="Tu contraseña de prueba"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      setLoginErrors((prev) => ({ ...prev, password: undefined, form: undefined }));
                    }}
                    aria-invalid={Boolean(loginErrors.password)}
                    aria-describedby={loginErrors.password ? 'err-login-password' : undefined}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    aria-label={showLoginPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    onClick={() => setShowLoginPass((v) => !v)}
                  >
                    {showLoginPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {loginErrors.password && (
                  <span id="err-login-password" className="field-error" role="alert">
                    {loginErrors.password}
                  </span>
                )}
              </div>

              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setShowRecovery(true); setRecoveryMessage(''); }}>
                  ¿Olvidaste tu contraseña?
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setTab('register')}
                >
                  ¿No tienes cuenta? Regístrate aquí
                </button>
                <button type="submit" className="btn btn-primary" disabled={isBusy}>
                  <LogIn size={16} aria-hidden="true" />
                  {isBusy ? 'Verificando...' : 'Iniciar sesión'}
                </button>
              </div>

              {ownRegisteredProfiles.length > 0 ? (
                <div
                  style={{
                    borderTop: '1px solid var(--border)',
                    paddingTop: '0.85rem',
                    marginTop: '0.25rem'
                  }}
                  className="stack-sm"
                >
                  <div className="small muted" style={{ fontWeight: 700 }}>
                    Cuentas creadas por ti en este navegador (requiere tu contraseña):
                  </div>
                  <div className="row-wrap">
                    {ownRegisteredProfiles.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          setLoginEmail(acc.email);
                          setLoginErrors({});
                        }}
                      >
                        <Avatar src={acc.avatarUrl} name={acc.name} size={18} />
                        <span>{acc.email}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="small muted" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                  Aún no has creado ninguna cuenta en este navegador. Cambia a la pestaña{' '}
                  <strong>Crear cuenta nueva</strong> para empezar.
                </div>
              )}
            </form>
          ) : (
            <form className="form-stack" onSubmit={handleRegisterSubmit} noValidate>
              {regErrors.form && (
                <div className="alert alert-error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>{regErrors.form}</span>
                </div>
              )}

              <div className="form-field">
                <span className="form-label">Fotografía de perfil</span>
                <div className="row-wrap">
                  <Avatar src={regAvatar} name="Vista previa de perfil" size={60} />
                  <div className="row-wrap">
                    {USER_AVATARS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        className={`btn btn-sm ${regAvatar === preset.url ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setRegAvatar(preset.url)}
                      >
                        {preset.label}
                      </button>
                    ))}
                    <label className="btn btn-secondary btn-sm">
                      <Upload size={14} aria-hidden="true" />
                      Subir foto
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.svg,.webp"
                        className="sr-only"
                        onChange={handleAvatarUpload}
                      />
                    </label>
                  </div>
                </div>
                {regErrors.avatar && (
                  <span className="field-error" role="alert">
                    {regErrors.avatar}
                  </span>
                )}
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="reg-name" className="form-label">
                    Nombre completo *
                  </label>
                  <input
                    id="reg-name"
                    className="input"
                    placeholder="Ej. Ana Torres Gómez"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    aria-invalid={Boolean(regErrors.name)}
                    aria-describedby={regErrors.name ? 'err-reg-name' : undefined}
                  />
                  {regErrors.name && (
                    <span id="err-reg-name" className="field-error" role="alert">
                      {regErrors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="reg-email" className="form-label">
                    Correo electrónico *
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    className="input"
                    placeholder="ana.torres@gmail.com / ana@hotmail.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    aria-invalid={Boolean(regErrors.email)}
                    aria-describedby={regErrors.email ? 'err-reg-email' : undefined}
                  />
                  <span className="small muted">Admite Gmail, Hotmail, Outlook, Yahoo, iCloud, Proton Mail y otros proveedores incluidos.</span>
                  {regErrors.email && (
                    <span id="err-reg-email" className="field-error" role="alert">
                      {regErrors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="reg-password" className="form-label">
                    Contraseña de prueba *
                  </label>
                  <div className="row-wrap" style={{ gap: '0.4rem' }}>
                    <input
                      id="reg-password"
                      type={showRegPass ? 'text' : 'password'}
                      className="input"
                      style={{ flex: 1 }}
                      placeholder="Mínimo 6 caracteres"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      aria-invalid={Boolean(regErrors.password)}
                      aria-describedby={regErrors.password ? 'err-reg-password' : undefined}
                    />
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label={showRegPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      onClick={() => setShowRegPass((v) => !v)}
                    >
                      {showRegPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {regErrors.password && (
                    <span id="err-reg-password" className="field-error" role="alert">
                      {regErrors.password}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="reg-confirm" className="form-label">
                    Confirmar contraseña *
                  </label>
                  <input
                    id="reg-confirm"
                    type={showRegPass ? 'text' : 'password'}
                    className="input"
                    placeholder="Repite la contraseña"
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    aria-invalid={Boolean(regErrors.confirm)}
                    aria-describedby={regErrors.confirm ? 'err-reg-confirm' : undefined}
                  />
                  {regErrors.confirm && (
                    <span id="err-reg-confirm" className="field-error" role="alert">
                      {regErrors.confirm}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="reg-headline" className="form-label">
                    Titular profesional *
                  </label>
                  <select
                    id="reg-headline"
                    className="input"
                    value={regHeadline}
                    onChange={(e) => setRegHeadline(e.target.value)}
                    aria-invalid={Boolean(regErrors.headline)}
                    aria-describedby={regErrors.headline ? 'err-reg-headline' : undefined}
                  >
                    {PROFESSIONAL_ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
                  </select>
                  {regErrors.headline && (
                    <span id="err-reg-headline" className="field-error" role="alert">
                      {regErrors.headline}
                    </span>
                  )}
                </div>

                <PostalLocationField value={regLocation} onChange={setRegLocation} country={regCountry} onCountryChange={setRegCountry} label="Dónde vives, trabajas o está tu empresa" error={regErrors.location} />
              </div>

              <div className="form-field">
                <label htmlFor="reg-skills" className="form-label">
                  Habilidades iniciales (separadas por comas)
                </label>
                <input
                  id="reg-skills"
                  className="input"
                  value={regSkills}
                  onChange={(e) => setRegSkills(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="reg-summary" className="form-label">
                  Presentación breve (opcional)
                </label>
                <textarea
                  id="reg-summary"
                  rows={3}
                  className="textarea"
                  placeholder="Cuéntale a la red tu experiencia o qué oportunidades estás buscando..."
                  value={regSummary}
                  onChange={(e) => setRegSummary(e.target.value)}
                />
              </div>

              <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setTab('login')}
                >
                  Ya tengo cuenta
                </button>
                <button type="submit" className="btn btn-primary" disabled={isBusy}>
                  <UserPlus size={16} aria-hidden="true" />
                  {isBusy ? 'Creando cuenta...' : 'Crear mi cuenta y entrar'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
