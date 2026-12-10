import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, ExternalLink, Globe2, Instagram, Linkedin, MapPin, Users } from 'lucide-react';
import { COMPANY_DIRECTORY, NETWORK_POSTS } from '../data/networkData';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';
import { NetworkFeed } from '../components/NetworkFeed';
import { JobCard } from '../components/JobCard';

export function CompanyDetailPage() {
  const { id } = useParams<{id:string}>();
  const { profiles, jobs, activeUserId, hasAppliedToJob } = useApp();
  const company = COMPANY_DIRECTORY.find(item=>item.id===id);
  const [following,setFollowing] = useState(false);
  const profile = profiles.find(item=>item.id===`company-${id}`);
  const companyJobs = useMemo(()=>jobs.filter(job=>job.ownerId===`company-${id}` && job.status==='Activa'),[jobs,id]);
  const posts = NETWORK_POSTS.filter(post=>post.companyId===id);
  if(!company) return <section className="card empty-state"><h1>Empresa no encontrada</h1><Link className="btn btn-primary" to="/empresas">Volver a empresas</Link></section>;

  return <div className="stack-md">
    <Link to="/empresas" className="small"><ArrowLeft size={14} style={{verticalAlign:'text-bottom'}}/> Volver al directorio</Link>
    <section className="card">
      <div className="company-cover" style={{height:170,background:`linear-gradient(115deg,${company.color},#172554)`}}><div className="company-logo" style={{width:96,height:96}}><Avatar src={company.logoUrl} fallbackSrc={company.fallbackLogoUrl} name={company.name} size={72} rounded={false}/></div></div>
      <div className="card-body stack-md">
        <div className="card-header-row"><div><h1 style={{margin:0,fontSize:'1.7rem'}}>{company.name}</h1><p className="muted" style={{margin:'.2rem 0'}}>{company.sector} · {company.country}</p><span className="badge badge-brand">Cuenta de empresa · perfil de demostración</span></div><button className={`btn ${following?'btn-secondary':'btn-primary'}`} onClick={()=>setFollowing(!following)}><Users size={16}/>{following?'Siguiendo':'Seguir empresa'}</button></div>
        <p style={{margin:0}}>{company.focus}</p>
        <div className="row-wrap small muted"><span><Users size={14} style={{verticalAlign:'text-bottom'}}/> {((profile?.connectionsCount??0)+(following?1:0)).toLocaleString('es-ES')} seguidores demo</span><span>·</span><span><Briefcase size={14} style={{verticalAlign:'text-bottom'}}/> {companyJobs.length} ofertas activas de demostración</span><span>·</span><span><MapPin size={14} style={{verticalAlign:'text-bottom'}}/> {company.country}</span></div>
        <div className="social-links"><a className="btn btn-ghost btn-sm" href={company.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn oficial <ExternalLink size={12}/></a>{company.instagram&&<a className="btn btn-ghost btn-sm" href={company.instagram} target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram <ExternalLink size={12}/></a>}{company.x&&<a className="btn btn-ghost btn-sm" href={company.x} target="_blank" rel="noreferrer">X <ExternalLink size={12}/></a>}<a className="btn btn-ghost btn-sm" href={company.site} target="_blank" rel="noreferrer"><Globe2 size={14}/> Sitio web <ExternalLink size={12}/></a></div>
        <p className="small muted" style={{margin:0}}>Este perfil es una simulación de TalentoPro. No representa una cuenta verificada ni una afiliación real de {company.name}.</p>
      </div>
    </section>
    <div className="two-col-grid">
      <section className="stack-md"><div className="card-header-row"><h2 style={{margin:0,fontSize:'1.2rem'}}>Publicaciones</h2><span className="small muted">{posts.length} publicaciones de ejemplo</span></div>
        {posts.length ? <NetworkFeed posts={posts}/> : <div className="card empty-state">Todavía no hay publicaciones de ejemplo.</div>}
      </section>
      <aside className="stack-md"><section className="card"><div className="card-body stack-sm"><h2 style={{margin:0,fontSize:'1.1rem'}}>Empleo en {company.name}</h2><p className="small muted" style={{margin:0}}>Ofertas ficticias para probar el flujo de búsqueda y postulación.</p>{companyJobs.length?companyJobs.map(job=><JobCard key={job.id} job={job} isOwner={activeUserId===job.ownerId} alreadyApplied={hasAppliedToJob(job.id)}/>):<p className="small muted">No hay ofertas de demostración activas.</p>}<Link to={`/ofertas?q=${encodeURIComponent(company.name)}`} className="btn btn-secondary btn-sm">Ver ofertas relacionadas</Link></div></section></aside>
    </div>
  </div>;
}
