import type { AppStateSnapshot } from '../types/domain';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildHeadMeta(url: string, state: AppStateSnapshot): { headTags: string; statusCode: number } {
  const cleanPath = url.split('?')[0];
  let title = 'TalentoPro · Red Profesional y Ofertas de Empleo';
  let description =
    'Plataforma profesional para mostrar tu experiencia, descubrir ofertas de empleo y postularte con documentos adjuntos.';
  let statusCode = 200;

  const profileMatch = cleanPath.match(/^\/perfiles\/([^/]+)$/);
  if (profileMatch) {
    const profileId = decodeURIComponent(profileMatch[1]);
    const profile = state.profiles.find((p) => p.id === profileId);
    if (profile) {
      title = `${profile.name} · Perfil profesional | TalentoPro`;
      description = `${profile.headline} · ${profile.location}. ${profile.summary}`;
    } else {
      title = 'Perfil no encontrado | TalentoPro';
      statusCode = 404;
    }
  } else if (cleanPath === '/perfiles') {
    title = 'Directorio de Perfiles Profesionales | TalentoPro';
    description = 'Explora perfiles profesionales verificados, experiencia, formación y habilidades.';
  } else if (cleanPath === '/ofertas') {
    title = 'Ofertas de Empleo | TalentoPro';
    description = 'Busca oportunidades laborales por texto, ubicación y modalidad (presencial, híbrido o remoto).';
  } else if (cleanPath === '/ofertas/nueva') {
    title = 'Publicar Nueva Oferta | TalentoPro';
  } else if (cleanPath.match(/^\/ofertas\/([^/]+)\/editar$/)) {
    title = 'Editar Oferta de Empleo | TalentoPro';
  } else {
    const jobMatch = cleanPath.match(/^\/ofertas\/([^/]+)$/);
    if (jobMatch) {
      const jobId = decodeURIComponent(jobMatch[1]);
      const job = state.jobs.find((j) => j.id === jobId);
      if (job) {
        title = `${job.title} en ${job.company} | TalentoPro`;
        description = `${job.location} · ${job.modality}. ${job.summary}`;
      } else {
        title = 'Oferta no encontrada | TalentoPro';
        statusCode = 404;
      }
    } else if (cleanPath === '/postulaciones') {
      title = 'Mis Postulaciones | TalentoPro';
    } else if (cleanPath === '/perfil/editar') {
      title = 'Editar Mi Perfil | TalentoPro';
    } else if (cleanPath === '/mis-ofertas') {
      title = 'Mis Ofertas Publicadas | TalentoPro';
    } else if (cleanPath === '/sesion' || cleanPath === '/login') {
      title = 'Iniciar Sesión | TalentoPro';
    } else if (cleanPath === '/registro') {
      title = 'Crear Cuenta | TalentoPro';
    } else if (
      cleanPath !== '/' &&
      !cleanPath.startsWith('/perfiles/') &&
      !cleanPath.startsWith('/ofertas/')
    ) {
      title = 'Página no encontrada | TalentoPro';
      statusCode = 404;
    }
  }

  const headTags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`
  ].join('\n    ');

  return { headTags, statusCode };
}
