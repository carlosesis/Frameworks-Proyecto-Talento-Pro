import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileText,
  Home,
  Info,
  LogIn,
  LogOut,
  Menu,
  PlusCircle,
  RotateCcw,
  Search,
  User,
  UserPlus,
  Users,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from './Avatar';

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    activeUser,
    logout,
    toast,
    dismissToast,
    renderedAt,
    resetDemoData,
    isBusy
  } = useApp();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sessionOpen, setSessionOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSessionOpen(false);
        setMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSessionOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavbarSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    navigate(trimmed ? `/ofertas?q=${encodeURIComponent(trimmed)}` : '/ofertas');
    setMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <header className="site-header">
        <div className="container navbar">
          <div className="navbar-left">
            <Link className="brand-link" to="/" aria-label="TalentoPro Inicio">
              <span className="brand-logo" aria-hidden="true">
                TP
              </span>
              <span>TalentoPro</span>
            </Link>

            <form className="nav-search" role="search" onSubmit={handleNavbarSearch}>
              <Search size={16} aria-hidden="true" color="#52525b" />
              <label htmlFor="nav-search-input" className="sr-only">
                Buscar empleos o habilidades
              </label>
              <input
                id="nav-search-input"
                type="search"
                placeholder="Buscar empleos, React, Madrid..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </form>
          </div>

          <nav aria-label="Navegación principal">
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Home size={16} aria-hidden="true" />
                  <span>Inicio</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/perfiles"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Users size={16} aria-hidden="true" />
                  <span>Perfiles</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/empresas"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Building2 size={16} aria-hidden="true" />
                  <span>Empresas</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/ofertas"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <Briefcase size={16} aria-hidden="true" />
                  <span>Empleos</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/postulaciones"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>Postulaciones</span>
                </NavLink>
              </li>
              {activeUser && (
                <li>
                  <NavLink
                    to="/ofertas/nueva"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <PlusCircle size={16} aria-hidden="true" />
                    <span>Publicar</span>
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>

          <div className="navbar-right">
            {activeUser ? (
              <div className="session-dropdown-wrap" ref={dropdownRef}>
                <button
                  type="button"
                  className="session-trigger"
                  aria-expanded={sessionOpen}
                  aria-haspopup="menu"
                  aria-label={`Menú de cuenta: ${activeUser.name}`}
                  onClick={() => setSessionOpen((prev) => !prev)}
                >
                  <Avatar src={activeUser.avatarUrl} name={activeUser.name} size={28} className="session-avatar" />
                  <span>{activeUser.name.split(' ')[0]}</span>
                  <ChevronDown size={15} aria-hidden="true" />
                </button>

                {sessionOpen && (
                  <div className="session-dropdown" role="menu" aria-label="Opciones de tu cuenta">
                    <div className="stack-sm">
                      <div className="row-wrap">
                        <Avatar src={activeUser.avatarUrl} name={activeUser.name} size={40} className="session-avatar" />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                            {activeUser.name}
                          </div>
                          <div className="small muted">{activeUser.demoEmail}</div>
                        </div>
                      </div>

                      <div
                        style={{
                          borderTop: '1px solid var(--border)',
                          paddingTop: '0.6rem',
                          marginTop: '0.25rem'
                        }}
                        className="stack-sm"
                      >
                        <Link
                          to={`/perfiles/${activeUser.id}`}
                          className="btn btn-secondary btn-sm"
                          onClick={() => setSessionOpen(false)}
                        >
                          <User size={14} aria-hidden="true" />
                          Ver mi perfil
                        </Link>
                        <Link
                          to="/perfil/editar"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSessionOpen(false)}
                        >
                          Editar mi perfil
                        </Link>
                        <Link
                          to="/mis-ofertas"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSessionOpen(false)}
                        >
                          Mis ofertas publicadas
                        </Link>
                        <Link
                          to="/postulaciones"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSessionOpen(false)}
                        >
                          Mis postulaciones
                        </Link>
                        <Link
                          to="/sesion"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSessionOpen(false)}
                        >
                          Cambiar o crear cuenta
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            logout();
                            setSessionOpen(false);
                          }}
                        >
                          <LogOut size={14} aria-hidden="true" />
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="row-wrap" style={{ gap: '0.4rem' }}>
                <Link to="/sesion" className="btn btn-ghost btn-sm">
                  <LogIn size={15} aria-hidden="true" />
                  <span>Iniciar sesión</span>
                </Link>
                <Link to="/registro" className="btn btn-primary btn-sm">
                  <UserPlus size={15} aria-hidden="true" />
                  <span>Crear cuenta</span>
                </Link>
              </div>
            )}

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="contenido-principal" className="main-content" tabIndex={-1}>
        <div className="container">
          {isBusy && (
            <div
              className="alert alert-info"
              role="status"
              aria-live="polite"
              style={{ marginBottom: '1rem' }}
            >
              <span>Procesando operación, espera un momento...</span>
            </div>
          )}
          {children}
        </div>
      </main>

      {toast && (
        <div
          className="toast-container"
          role={toast.kind === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <div
            className={`alert ${
              toast.kind === 'success'
                ? 'alert-success'
                : toast.kind === 'error'
                  ? 'alert-error'
                  : 'alert-info'
            }`}
          >
            {toast.kind === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
            {toast.kind === 'error' && <AlertCircle size={18} aria-hidden="true" />}
            {toast.kind === 'info' && <Info size={18} aria-hidden="true" />}
            <span style={{ flex: 1 }}>{toast.text}</span>
            <button
              type="button"
              aria-label="Cerrar notificación"
              onClick={dismissToast}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0 0.25rem'
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>TalentoPro</strong> · Red profesional y empleo con React SSR.{' '}
            <span className="muted">
              Entorno de demostración · Renderizado en servidor:{' '}
              {renderedAt ? new Date(renderedAt).toLocaleString('es-ES') : ''}
            </span>
          </div>
          <div className="row-wrap">
            <Link to="/perfiles">Perfiles</Link>
            <Link to="/ofertas">Ofertas</Link>
            <Link to="/sesion">Iniciar sesión</Link>
            <Link to="/registro">Crear cuenta</Link>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={isBusy}
              onClick={() => resetDemoData()}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Restablecer red
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
