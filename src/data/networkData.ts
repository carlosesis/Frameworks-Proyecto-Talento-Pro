export interface CompanyInfo {
  id: string;
  name: string;
  sector: string;
  country: string;
  site: string;
  focus: string;
  initials: string;
  logoUrl: string;
  fallbackLogoUrl?: string;
  color: string;
  linkedin: string;
  instagram?: string;
  x?: string;
  leader: string;
}

export const COMPANY_DIRECTORY: CompanyInfo[] = [
  { id:'microsoft', name:'Microsoft', sector:'Tecnología y software', country:'Estados Unidos', site:'https://www.microsoft.com', focus:'Cloud, productividad, IA y software empresarial.', initials:'MS', logoUrl:'https://unavatar.io/x/Microsoft', fallbackLogoUrl:'https://cdn.simpleicons.org/microsoft/5E5E5E', color:'#5E5E5E', linkedin:'https://www.linkedin.com/company/microsoft', instagram:'https://www.instagram.com/microsoft/', x:'https://x.com/Microsoft', leader:'Satya Nadella' },
  { id:'google', name:'Google', sector:'Tecnología e internet', country:'Estados Unidos', site:'https://about.google', focus:'Búsqueda, publicidad, Android, cloud e inteligencia artificial.', initials:'G', logoUrl:'https://unavatar.io/x/Google', fallbackLogoUrl:'https://cdn.simpleicons.org/google/4285F4', color:'#4285F4', linkedin:'https://www.linkedin.com/company/google', instagram:'https://www.instagram.com/google/', x:'https://x.com/Google', leader:'Sundar Pichai' },
  { id:'apple', name:'Apple', sector:'Tecnología y electrónica', country:'Estados Unidos', site:'https://www.apple.com', focus:'Dispositivos, servicios y ecosistema digital.', initials:'A', logoUrl:'https://unavatar.io/x/Apple', fallbackLogoUrl:'https://cdn.simpleicons.org/apple/111111', color:'#111111', linkedin:'https://www.linkedin.com/company/apple', instagram:'https://www.instagram.com/apple/', x:'https://x.com/Apple', leader:'Tim Cook' },
  { id:'amazon', name:'Amazon', sector:'Comercio y tecnología', country:'Estados Unidos', site:'https://www.aboutamazon.com', focus:'Comercio electrónico, logística y servicios cloud AWS.', initials:'a', logoUrl:'https://unavatar.io/x/amazon', fallbackLogoUrl:'https://cdn.simpleicons.org/amazon/FF9900', color:'#FF9900', linkedin:'https://www.linkedin.com/company/amazon', instagram:'https://www.instagram.com/amazon/', x:'https://x.com/amazon', leader:'Andy Jassy' },
  { id:'nvidia', name:'NVIDIA', sector:'Semiconductores e IA', country:'Estados Unidos', site:'https://www.nvidia.com', focus:'GPU, computación acelerada e infraestructura de IA.', initials:'N', logoUrl:'https://unavatar.io/x/nvidia', fallbackLogoUrl:'https://cdn.simpleicons.org/nvidia/76B900', color:'#76B900', linkedin:'https://www.linkedin.com/company/nvidia', instagram:'https://www.instagram.com/nvidia/', x:'https://x.com/nvidia', leader:'Jensen Huang' },
  { id:'meta', name:'Meta', sector:'Tecnología y redes sociales', country:'Estados Unidos', site:'https://about.meta.com', focus:'Plataformas sociales, mensajería y realidad virtual.', initials:'∞', logoUrl:'https://unavatar.io/x/Meta', fallbackLogoUrl:'https://cdn.simpleicons.org/meta/0866FF', color:'#0866FF', linkedin:'https://www.linkedin.com/company/meta', instagram:'https://www.instagram.com/meta/', x:'https://x.com/Meta', leader:'Mark Zuckerberg' },
  { id:'ibm', name:'IBM', sector:'Tecnología empresarial', country:'Estados Unidos', site:'https://www.ibm.com', focus:'Consultoría, infraestructura, software e IA empresarial.', initials:'IBM', logoUrl:'https://unavatar.io/x/IBM', fallbackLogoUrl:'https://cdn.simpleicons.org/ibm/1261FE', color:'#1261FE', linkedin:'https://www.linkedin.com/company/ibm', instagram:'https://www.instagram.com/ibm/', x:'https://x.com/IBM', leader:'Arvind Krishna' },
  { id:'adobe', name:'Adobe', sector:'Software creativo', country:'Estados Unidos', site:'https://www.adobe.com', focus:'Creatividad, documentos y experiencias digitales.', initials:'A', logoUrl:'https://unavatar.io/x/Adobe', fallbackLogoUrl:'https://cdn.simpleicons.org/adobe/EB1000', color:'#EB1000', linkedin:'https://www.linkedin.com/company/adobe', instagram:'https://www.instagram.com/adobe/', x:'https://x.com/Adobe', leader:'Shantanu Narayen' },
  { id:'salesforce', name:'Salesforce', sector:'Software empresarial', country:'Estados Unidos', site:'https://www.salesforce.com', focus:'CRM, automatización y plataformas empresariales.', initials:'SF', logoUrl:'https://unavatar.io/x/salesforce', fallbackLogoUrl:'https://cdn.simpleicons.org/salesforce/00A1E0', color:'#00A1E0', linkedin:'https://www.linkedin.com/company/salesforce', instagram:'https://www.instagram.com/salesforce/', x:'https://x.com/salesforce', leader:'Marc Benioff' },
  { id:'netflix', name:'Netflix', sector:'Entretenimiento', country:'Estados Unidos', site:'https://about.netflix.com', focus:'Producción y distribución de entretenimiento.', initials:'N', logoUrl:'https://unavatar.io/x/netflix', fallbackLogoUrl:'https://cdn.simpleicons.org/netflix/E50914', color:'#E50914', linkedin:'https://www.linkedin.com/company/netflix', instagram:'https://www.instagram.com/netflix/', x:'https://x.com/netflix', leader:'Ted Sarandos y Greg Peters' },
  { id:'spotify', name:'Spotify', sector:'Tecnología y audio', country:'Suecia', site:'https://newsroom.spotify.com', focus:'Streaming de música, podcasts y audio.', initials:'S', logoUrl:'https://unavatar.io/x/Spotify', fallbackLogoUrl:'https://cdn.simpleicons.org/spotify/1DB954', color:'#1DB954', linkedin:'https://www.linkedin.com/company/spotify', instagram:'https://www.instagram.com/spotify/', x:'https://x.com/Spotify', leader:'Daniel Ek' },
  { id:'toyota', name:'Toyota', sector:'Automoción', country:'Japón', site:'https://global.toyota', focus:'Movilidad, automoción e ingeniería.', initials:'T', logoUrl:'https://unavatar.io/x/Toyota', fallbackLogoUrl:'https://cdn.simpleicons.org/toyota/EB0A1E', color:'#EB0A1E', linkedin:'https://www.linkedin.com/company/toyota', instagram:'https://www.instagram.com/toyota/', x:'https://x.com/Toyota', leader:'Koji Sato' },
  { id:'samsung', name:'Samsung', sector:'Electrónica y tecnología', country:'Corea del Sur', site:'https://www.samsung.com', focus:'Electrónica, semiconductores y dispositivos.', initials:'S', logoUrl:'https://unavatar.io/x/Samsung', fallbackLogoUrl:'https://cdn.simpleicons.org/samsung/1428A0', color:'#1428A0', linkedin:'https://www.linkedin.com/company/samsung-electronics', instagram:'https://www.instagram.com/samsung/', x:'https://x.com/Samsung', leader:'Jong-Hee Han' },
  { id:'mercadolibre', name:'Mercado Libre', sector:'Comercio y fintech', country:'Argentina', site:'https://www.mercadolibre.com', focus:'Comercio electrónico y servicios financieros digitales.', initials:'M', logoUrl:'https://unavatar.io/x/ML_Argentina', fallbackLogoUrl:'https://cdn.simpleicons.org/mercadolibre/FFE600', color:'#FFE600', linkedin:'https://www.linkedin.com/company/mercadolibre', instagram:'https://www.instagram.com/mercadolibre/', x:'https://x.com/ML_Argentina', leader:'Marcos Galperin' },
  { id:'openai', name:'OpenAI', sector:'Investigación y tecnología de IA', country:'Estados Unidos', site:'https://openai.com', focus:'Investigación y desarrollo de inteligencia artificial.', initials:'◎', logoUrl:'https://unavatar.io/x/OpenAI', fallbackLogoUrl:'https://cdn.simpleicons.org/openai/111111', color:'#111111', linkedin:'https://www.linkedin.com/company/openai', instagram:'https://www.instagram.com/openai/', x:'https://x.com/OpenAI', leader:'Sam Altman' },
  { id:'tesla', name:'Tesla', sector:'Automoción y energía', country:'Estados Unidos', site:'https://www.tesla.com', focus:'Vehículos eléctricos, energía y almacenamiento.', initials:'T', logoUrl:'https://unavatar.io/x/Tesla', fallbackLogoUrl:'https://cdn.simpleicons.org/tesla/E82127', color:'#E82127', linkedin:'https://www.linkedin.com/company/tesla-motors', instagram:'https://www.instagram.com/teslamotors/', x:'https://x.com/Tesla', leader:'Elon Musk' },
  { id:'amd', name:'AMD', sector:'Semiconductores', country:'Estados Unidos', site:'https://www.amd.com', focus:'Procesadores, GPU y computación de alto rendimiento.', initials:'AMD', logoUrl:'https://unavatar.io/x/AMD', fallbackLogoUrl:'https://cdn.simpleicons.org/amd/ED1C24', color:'#ED1C24', linkedin:'https://www.linkedin.com/company/amd', instagram:'https://www.instagram.com/amd/', x:'https://x.com/AMD', leader:'Lisa Su' },
  { id:'canva', name:'Canva', sector:'Software creativo', country:'Australia', site:'https://www.canva.com', focus:'Herramientas de diseño visual y comunicación.', initials:'C', logoUrl:'https://unavatar.io/x/canva', fallbackLogoUrl:'https://cdn.simpleicons.org/canva/00C4CC', color:'#00C4CC', linkedin:'https://www.linkedin.com/company/canva', instagram:'https://www.instagram.com/canva/', x:'https://x.com/canva', leader:'Melanie Perkins' },
  { id:'uber', name:'Uber', sector:'Movilidad y tecnología', country:'Estados Unidos', site:'https://www.uber.com', focus:'Movilidad, entregas y plataformas logísticas.', initials:'U', logoUrl:'https://unavatar.io/x/Uber', fallbackLogoUrl:'https://cdn.simpleicons.org/uber/000000', color:'#000000', linkedin:'https://www.linkedin.com/company/uber-com', instagram:'https://www.instagram.com/uber/', x:'https://x.com/Uber', leader:'Dara Khosrowshahi' },
  { id:'airbnb', name:'Airbnb', sector:'Viajes y tecnología', country:'Estados Unidos', site:'https://news.airbnb.com', focus:'Plataforma global de alojamientos y experiencias.', initials:'A', logoUrl:'https://unavatar.io/x/airbnb', fallbackLogoUrl:'https://cdn.simpleicons.org/airbnb/FF5A5F', color:'#FF5A5F', linkedin:'https://www.linkedin.com/company/airbnb', instagram:'https://www.instagram.com/airbnb/', x:'https://x.com/airbnb', leader:'Brian Chesky' },
  { id:'shopify', name:'Shopify', sector:'Comercio y software', country:'Canadá', site:'https://www.shopify.com', focus:'Infraestructura de comercio digital para negocios.', initials:'S', logoUrl:'https://unavatar.io/x/Shopify', fallbackLogoUrl:'https://cdn.simpleicons.org/shopify/7AB55C', color:'#7AB55C', linkedin:'https://www.linkedin.com/company/shopify', instagram:'https://www.instagram.com/shopify/', x:'https://x.com/Shopify', leader:'Tobias Lütke' },
  { id:'intel', name:'Intel', sector:'Semiconductores', country:'Estados Unidos', site:'https://www.intel.com', focus:'Procesadores, semiconductores y plataformas de cómputo.', initials:'I', logoUrl:'https://unavatar.io/x/Intel', fallbackLogoUrl:'https://cdn.simpleicons.org/intel/0071C5', color:'#0071C5', linkedin:'https://www.linkedin.com/company/intel-corporation', instagram:'https://www.instagram.com/intel/', x:'https://x.com/Intel', leader:'Lip-Bu Tan' },
  { id:'oracle', name:'Oracle', sector:'Software empresarial', country:'Estados Unidos', site:'https://www.oracle.com', focus:'Bases de datos, cloud y aplicaciones empresariales.', initials:'O', logoUrl:'https://unavatar.io/x/Oracle', fallbackLogoUrl:'https://cdn.simpleicons.org/oracle/F80000', color:'#F80000', linkedin:'https://www.linkedin.com/company/oracle', instagram:'https://www.instagram.com/oracle/', x:'https://x.com/Oracle', leader:'Clay Magouyrk y Mike Sicilia' },
  { id:'accenture', name:'Accenture', sector:'Consultoría tecnológica', country:'Irlanda', site:'https://www.accenture.com', focus:'Consultoría, transformación digital e ingeniería.', initials:'A', logoUrl:'https://unavatar.io/x/Accenture', fallbackLogoUrl:'https://cdn.simpleicons.org/accenture/A100FF', color:'#A100FF', linkedin:'https://www.linkedin.com/company/accenture', instagram:'https://www.instagram.com/accenture/', x:'https://x.com/Accenture', leader:'Julie Sweet' },
  { id:'github', name:'GitHub', sector:'Desarrollo de software', country:'Estados Unidos', site:'https://github.com', focus:'Colaboración, repositorios y herramientas para desarrolladores.', initials:'GH', logoUrl:'https://unavatar.io/x/GitHub', fallbackLogoUrl:'https://cdn.simpleicons.org/github/181717', color:'#181717', linkedin:'https://www.linkedin.com/company/github', instagram:'https://www.instagram.com/github/', x:'https://x.com/GitHub', leader:'Thomas Dohmke' }
];

export interface NetworkPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHeadline: string;
  avatarUrl?: string;
  companyId?: string;
  body: string;
  createdAt: string;
  likes: number;
  comments: number;
  tag?: string;
}

export const NETWORK_POSTS: NetworkPost[] = [
  { id:'post-ms-1', authorId:'company-microsoft', authorName:'Microsoft', authorHeadline:'Cuenta de empresa · Tecnología', avatarUrl:COMPANY_DIRECTORY[0].logoUrl, companyId:'microsoft', body:'La inteligencia artificial está cambiando la forma en que los equipos trabajan. Esta semana compartimos nuevas ideas para crear herramientas más accesibles, útiles y seguras para las organizaciones.', createdAt:'Hace 2 h', likes:2840, comments:186, tag:'Innovación' },
  { id:'post-google-1', authorId:'company-google', authorName:'Google', authorHeadline:'Cuenta de empresa · Tecnología e internet', avatarUrl:COMPANY_DIRECTORY[1].logoUrl, companyId:'google', body:'Buscamos personas curiosas que quieran resolver problemas complejos a escala. Nuestro equipo de ingeniería sigue creciendo en Cloud, infraestructura y experiencias con IA.', createdAt:'Hace 5 h', likes:1930, comments:124, tag:'Talento' },
  { id:'post-openai-1', authorId:'company-openai', authorName:'OpenAI', authorHeadline:'Cuenta de empresa · Investigación en IA', avatarUrl:COMPANY_DIRECTORY[14].logoUrl, companyId:'openai', body:'La investigación responsable requiere equipos multidisciplinares: ingeniería, diseño, seguridad, políticas públicas y operaciones. Conoce las oportunidades abiertas en nuestro perfil de TalentoPro.', createdAt:'Ayer', likes:5200, comments:432, tag:'IA' },
  { id:'post-nvidia-1', authorId:'company-nvidia', authorName:'NVIDIA', authorHeadline:'Cuenta de empresa · Semiconductores e IA', avatarUrl:COMPANY_DIRECTORY[4].logoUrl, companyId:'nvidia', body:'La computación acelerada abre nuevas posibilidades para la ciencia, la industria y la creatividad. Estamos ampliando equipos de software, sistemas y machine learning.', createdAt:'Ayer', likes:3110, comments:205, tag:'Ingeniería' },
  { id:'post-person-1', authorId:'valeria-mendez', authorName:'Valeria Méndez', authorHeadline:'Product Designer · Perfil ficticio de demostración', body:'Hoy terminé de documentar un sistema de diseño que llevaba meses creciendo. Mi mayor aprendizaje: los componentes consistentes no solo ahorran tiempo, también hacen que los productos sean más inclusivos.', createdAt:'Hace 1 h', likes:48, comments:9, tag:'Diseño' },
  { id:'post-person-2', authorId:'diego-ruiz', authorName:'Diego Ruiz', authorHeadline:'Desarrollador Backend · Perfil ficticio de demostración', body:'Pequeño recordatorio para quienes están empezando en backend: aprende bien HTTP, SQL, pruebas y observabilidad antes de saltar a diez frameworks. Los fundamentos siguen pagando dividendos.', createdAt:'Hace 4 h', likes:76, comments:14, tag:'Desarrollo' },
  { id:'post-person-3', authorId:'camila-torres', authorName:'Camila Torres', authorHeadline:'People & Talent Partner · Perfil ficticio de demostración', body:'Estamos probando entrevistas estructuradas y ejercicios relacionados con el trabajo real. Menos preguntas trampa, más contexto y criterios claros para todas las personas candidatas.', createdAt:'Ayer', likes:112, comments:21, tag:'Recursos humanos' },
  { id:'post-person-4', authorId:'mateo-delgado', authorName:'Mateo Delgado Paredes', authorHeadline:'Backend Engineer · Data & APIs', body:'Compartí con el equipo una guía de buenas prácticas para diseñar APIs observables. La documentación útil también es parte del producto.', createdAt:'Ayer', likes:33, comments:5, tag:'Tecnología' },
  ...COMPANY_DIRECTORY.filter(company => !['microsoft','google','openai','nvidia'].includes(company.id)).map((company, index): NetworkPost => ({
    id:`post-${company.id}-1`,
    authorId:`company-${company.id}`,
    authorName:company.name,
    authorHeadline:`Cuenta de empresa · ${company.sector}`,
    avatarUrl:company.logoUrl,
    companyId:company.id,
    body:[
      `En ${company.name} seguimos trabajando para desarrollar productos y servicios que aporten valor a nuestros clientes. Conoce las oportunidades de nuestro equipo y comparte tu experiencia.`,
      `La innovación nace de equipos diversos y colaborativos. En ${company.name} destacamos el aprendizaje continuo, la calidad y el impacto de cada proyecto.`,
      `Estamos conectando tecnología, creatividad y talento para resolver retos reales. Explora las áreas profesionales y vacantes de demostración de ${company.name}.`
    ][index % 3],
    createdAt:index % 2 === 0 ? 'Hace 2 días' : 'Esta semana',
    likes:210 + index * 83,
    comments:12 + index * 7,
    tag:'Actualidad de empresa'
  }))
];

export const PUBLIC_PEOPLE = [
  { name:'Satya Nadella', role:'Presidente y CEO de Microsoft', category:'Empresario', handle:'satyanadella', avatarUrl:'https://unavatar.io/x/satyanadella' },
  { name:'Sundar Pichai', role:'CEO de Google y Alphabet', category:'Empresario', handle:'sundarpichai', avatarUrl:'https://unavatar.io/x/sundarpichai' },
  { name:'Tim Cook', role:'CEO de Apple', category:'Empresario', handle:'tim_cook', avatarUrl:'https://unavatar.io/x/tim_cook' },
  { name:'Jensen Huang', role:'CEO de NVIDIA', category:'Empresario', handle:'nvidia', avatarUrl:'https://unavatar.io/x/nvidia' },
  { name:'Lisa Su', role:'CEO de AMD', category:'Empresaria', handle:'LisaSu', avatarUrl:'https://unavatar.io/x/LisaSu' },
  { name:'Sam Altman', role:'CEO de OpenAI', category:'Empresario', handle:'sama', avatarUrl:'https://unavatar.io/x/sama' },
  { name:'Marc Benioff', role:'CEO de Salesforce', category:'Empresario', handle:'Benioff', avatarUrl:'https://unavatar.io/x/Benioff' },
  { name:'Melanie Perkins', role:'Cofundadora de Canva', category:'Empresaria', handle:'MelanieCanva', avatarUrl:'https://unavatar.io/x/MelanieCanva' },
  { name:'Dara Khosrowshahi', role:'CEO de Uber', category:'Empresario', handle:'dkhos', avatarUrl:'https://unavatar.io/x/dkhos' },
  { name:'Brian Chesky', role:'Cofundador de Airbnb', category:'Empresario', handle:'bchesky', avatarUrl:'https://unavatar.io/x/bchesky' },
];

export const DEMO_PEOPLE = [
  { id:'valeria-mendez', name:'Valeria Méndez', headline:'Product Designer UX/UI · Design Systems', location:'Madrid, España', summary:'Diseñadora de producto ficticia para poblar la red de demostración. Especializada en investigación, accesibilidad y sistemas de diseño.', skills:['Figma','Design Systems','UX Research','Accesibilidad'] },
  { id:'diego-ruiz', name:'Diego Ruiz', headline:'Desarrollador Backend · Node.js & PostgreSQL', location:'Ciudad de México, México', summary:'Profesional ficticio de demostración. Construye APIs, servicios distribuidos y herramientas internas.', skills:['Node.js','PostgreSQL','Docker','AWS'] },
  { id:'camila-torres', name:'Camila Torres', headline:'People & Talent Partner · Selección tecnológica', location:'Bogotá, Colombia', summary:'Perfil ficticio para mostrar publicaciones, experiencia y conexiones en TalentoPro.', skills:['Talent Acquisition','Entrevistas','People Analytics'] },
  { id:'lucas-ferreira', name:'Lucas Ferreira', headline:'Data Scientist · Machine Learning', location:'São Paulo, Brasil', summary:'Perfil ficticio de demostración con interés en modelos predictivos, analítica y MLOps.', skills:['Python','Machine Learning','SQL','MLOps'] },
  { id:'ana-martinez', name:'Ana Martínez', headline:'Marketing Manager · Growth & Brand', location:'Miami, Estados Unidos', summary:'Perfil ficticio de demostración. Experiencia en estrategia de marca, adquisición y contenidos digitales.', skills:['Growth','SEO','Brand Strategy','Analytics'] },
  { id:'andres-castro', name:'Andrés Castro', headline:'Founder · SaaS y productos digitales', location:'Medellín, Colombia', summary:'Emprendedor ficticio de demostración que está construyendo herramientas SaaS para pymes.', skills:['Emprendimiento','Producto','Ventas B2B','SaaS'] },
  { id:'isabel-romero', name:'Isabel Romero', headline:'CFO · Finanzas corporativas', location:'Madrid, España', summary:'Perfil ficticio de demostración con experiencia en planificación financiera y operaciones.', skills:['Finanzas','FP&A','Estrategia','Liderazgo'] },
  { id:'nicolas-perez', name:'Nicolás Pérez', headline:'Ciberseguridad · Security Engineer', location:'Buenos Aires, Argentina', summary:'Perfil ficticio de demostración centrado en seguridad de aplicaciones y respuesta a incidentes.', skills:['AppSec','Cloud Security','SIEM','DevSecOps'] },
  { id:'paula-gomez', name:'Paula Gómez', headline:'Founder & CEO · E-commerce', location:'Santiago, Chile', summary:'Emprendedora ficticia de demostración con foco en comercio electrónico y experiencia de cliente.', skills:['E-commerce','Operaciones','CX','Marketing'] },
  { id:'marcos-silva', name:'Marcos Silva', headline:'Engineering Manager · Cloud Platforms', location:'Lisboa, Portugal', summary:'Perfil ficticio de demostración para mostrar liderazgo técnico y gestión de equipos distribuidos.', skills:['Cloud','Kubernetes','People Management','SRE'] }
];
