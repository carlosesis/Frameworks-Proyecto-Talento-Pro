import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="card empty-state" role="alert">
      <h1>Página no encontrada (404)</h1>
      <p>La ruta solicitada no existe dentro de TalentoPro.</p>
      <div className="row-wrap" style={{ justifyContent: 'center', marginTop: '1rem' }}>
        <Link to="/" className="btn btn-primary">
          Ir al inicio
        </Link>
        <Link to="/ofertas" className="btn btn-secondary">
          Ver ofertas de empleo
        </Link>
      </div>
    </section>
  );
}
