import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ExternalLink, Search, Users, Briefcase, Instagram, Linkedin, Globe2 } from 'lucide-react';
import { COMPANY_DIRECTORY, PUBLIC_PEOPLE } from '../data/networkData';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/Avatar';

export function CompaniesPage() {
  const { profiles, jobs } = useApp();
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState('Todos');
  const sectors = ['Todos', ...Array.from(new Set(COMPANY_DIRECTORY.map(c => c.sector))).sort()];
  const filtered = useMemo(() => COMPANY_DIRECTORY.filter(c => {
    const q = query.trim().toLowerCase();
    return (!q || [c.name,c.sector,c.country,c.leader,c.focus].some(v => v.toLowerCase().includes(q))) && (sector === 'Todos' || c.sector === sector);
  }), [query, sector]);

  return <div className="stack-md">
    <section className="card"><div className="card-body stack-md">
      <div className="card-header-row"><div><p className="eyebrow">TALENTOPRO · RED PROFESIONAL</p><h1 style={{margin:0,fontSize:'1.65rem'}}>Empresas en TalentoPro</h1><p className="muted" style={{margin:'.35rem 0 0'}}>Perfiles de empresa, publicaciones, actividad y oportunidades laborales en una misma red.</p></div><span className="badge badge-neutral">{COMPANY_DIRECTORY.length} empresas</span></div>
      <div className="form-field"><label htmlFor="company-search" className="form-label">Buscar empresa, sector o referente</label><div className="row-wrap"><div style={{position:'relative',flex:1}}><Search size={16} style={{position:'absolute',left:11,top:12,color:'var(--text-muted)'}}/><input id="company-search" className="input" style={{paddingLeft:'2.1rem'}} placeholder="Ej. Microsoft, IA, Japón..." value={query} onChange={e=>setQuery(e.target.value)}/></div><select className="select" style={{maxWidth:280}} aria-label="Filtrar por sector" value={sector} onChange={e=>setSector(e.target.value)}>{sectors.map(s=><option key={s}>{s}</option>)}</select></div></div>
    </div></section>

    <section className="stack-sm">
      <div className="card-header-row"><h2 style={{margin:0,fontSize:'1.2rem'}}><Building2 size={19} style={{verticalAlign:'text-bottom'}}/> Directorio de empresas</h2><span className="small muted">{filtered.length} resultados</span></div>
      <div className="cards-grid">{filtered.map(c=>{
        const profile = profiles.find(p=>p.id===`company-${c.id}`);
        const companyJobs = jobs.filter(j=>j.ownerId===`company-${c.id}` && j.status==='Activa');
        return <article className="card company-card" key={c.id}>
          <div className="company-cover" style={{background:`linear-gradient(115deg,${c.color},#172554)`}}>
            <div className="company-logo"><Avatar src={c.logoUrl} fallbackSrc={c.fallbackLogoUrl} name={c.name} size={58} rounded={false}/></div>
            <span className="badge" style={{marginLeft:'auto',background:'rgba(255,255,255,.18)',color:'#fff'}}>Cuenta de empresa · demo</span>
          </div>
          <div className="card-body stack-sm">
            <div><h3 style={{margin:0,fontSize:'1.12rem'}}><Link to={`/empresas/${c.id}`} style={{color:'var(--text-primary)'}}>{c.name}</Link></h3><p className="small muted" style={{margin:'.15rem 0 0'}}>{c.sector} · {c.country}</p></div>
            <p className="small" style={{margin:0}}>{c.focus}</p>
            <div className="row-wrap small muted"><span><Users size={14} style={{verticalAlign:'text-bottom'}}/> {(profile?.connectionsCount ?? 0).toLocaleString('es-ES')} seguidores demo</span><span>·</span><span><Briefcase size={14} style={{verticalAlign:'text-bottom'}}/> {companyJobs.length} ofertas</span></div>
            <div className="row-wrap"><a className="btn btn-ghost btn-sm" href={c.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn</a>{c.instagram&&<a className="btn btn-ghost btn-sm" href={c.instagram} target="_blank" rel="noreferrer"><Instagram size={14}/> Instagram</a>}{c.x&&<a className="btn btn-ghost btn-sm" href={c.x} target="_blank" rel="noreferrer">X</a>}<a className="btn btn-ghost btn-sm" href={c.site} target="_blank" rel="noreferrer"><Globe2 size={14}/> Web</a></div>
            <Link to={`/empresas/${c.id}`} className="btn btn-primary btn-sm">Ver perfil y ofertas <ExternalLink size={14}/></Link>
          </div>
        </article>;
      })}</div>
      {filtered.length===0&&<div className="card empty-state"><p>No encontramos empresas con esos filtros.</p><button className="btn btn-secondary" onClick={()=>{setQuery('');setSector('Todos')}}>Limpiar filtros</button></div>}
    </section>

    <section className="card"><div className="card-body stack-md">
      <div><h2 style={{margin:0,fontSize:'1.2rem'}}><Users size={19} style={{verticalAlign:'text-bottom'}}/> Empresarios y referentes públicos</h2><p className="small muted" style={{margin:'.25rem 0 0'}}>Fotografías enlazadas a perfiles públicos cuando están disponibles. Si la imagen no carga, se muestra un avatar con iniciales.</p></div>
      <div className="cards-grid">{PUBLIC_PEOPLE.map(person=><article className="reference-person" key={person.name}><Avatar src={person.avatarUrl} name={person.name} size={52}/><div style={{minWidth:0,flex:1}}><strong>{person.name}</strong><div className="small muted">{person.role}</div><span className="badge badge-neutral">{person.category}</span><div className="small"><a href={`https://x.com/${person.handle}`} target="_blank" rel="noreferrer">Perfil / fuente pública <ExternalLink size={12} style={{verticalAlign:'text-bottom'}}/></a></div></div></article>)}</div>
    </div></section>
    <p className="small muted">Las cuentas de empresa y publicaciones de esta demo no han sido creadas ni administradas por las organizaciones. Las ofertas están marcadas como demostrativas y no son vacantes oficiales. Los enlaces sociales apuntan a los canales públicos de las marcas.</p>
  </div>;
}
