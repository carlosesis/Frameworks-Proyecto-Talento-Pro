import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ThumbsUp, Send } from 'lucide-react';
import { Avatar } from './Avatar';
import type { NetworkPost } from '../data/networkData';

export function NetworkFeed({ posts, compact = false }: { posts: NetworkPost[]; compact?: boolean }) {
  const [liked, setLiked] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  return <div className="stack-md">
    {posts.map(post => {
      const isLiked = liked.includes(post.id);
      const authorHref = post.companyId ? `/empresas/${post.companyId}` : `/perfiles/${post.authorId}`;
      const currentComments = comments[post.id] ?? [];
      return <article className="card" key={post.id}>
        <div className="card-body feed-post">
          <div className="feed-post-header">
            <Link to={authorHref} aria-label={`Ver perfil de ${post.authorName}`}>
              <Avatar src={post.avatarUrl} name={post.authorName} size={48} />
            </Link>
            <div style={{minWidth:0,flex:1}}>
              <Link to={authorHref} style={{fontWeight:750,color:'var(--text-primary)'}}>{post.authorName}</Link>
              <div className="small muted">{post.authorHeadline}</div>
              <div className="small muted">{post.createdAt}{post.tag ? ` · ${post.tag}` : ''}</div>
            </div>
            {post.companyId && <span className="badge badge-brand">Empresa</span>}
          </div>
          <div className="feed-post-body">{post.body}</div>
          {!compact && <div className="row-wrap small muted" style={{justifyContent:'space-between'}}>
            <span>{(post.likes + (isLiked ? 1 : 0)).toLocaleString('es-ES')} reacciones</span>
            <button className="feed-action" type="button" onClick={() => setExpanded(expanded === post.id ? null : post.id)}>{post.comments + currentComments.length} comentarios</button>
          </div>}
          <div className="feed-actions">
            <button type="button" className={`feed-action ${isLiked ? 'liked' : ''}`} onClick={() => setLiked(old => isLiked ? old.filter(id => id !== post.id) : [...old, post.id])}>
              <ThumbsUp size={16} style={{verticalAlign:'text-bottom'}} /> {isLiked ? 'Te gusta' : 'Me gusta'}
            </button>
            <button type="button" className="feed-action" onClick={() => setExpanded(expanded === post.id ? null : post.id)}>
              <MessageCircle size={16} style={{verticalAlign:'text-bottom'}} /> Comentar
            </button>
          </div>
          {expanded === post.id && <div className="stack-sm">
            {currentComments.map((comment,index)=><div key={`${post.id}-${index}`} className="small" style={{background:'var(--bg-muted)',borderRadius:10,padding:'.55rem .7rem'}}>{comment}</div>)}
            <form className="row-wrap" onSubmit={e=>{e.preventDefault();const value=(drafts[post.id]??'').trim();if(!value)return;setComments(old=>({...old,[post.id]:[...(old[post.id]??[]),value]}));setDrafts(old=>({...old,[post.id]:''}));}}>
              <input className="input" aria-label={`Escribir comentario en ${post.authorName}`} placeholder="Escribe un comentario..." value={drafts[post.id]??''} onChange={e=>setDrafts(old=>({...old,[post.id]:e.target.value}))}/>
              <button type="submit" className="btn btn-primary btn-sm" disabled={!(drafts[post.id]??'').trim()}><Send size={14}/> Enviar</button>
            </form>
          </div>}
        </div>
      </article>;
    })}
  </div>;
}
