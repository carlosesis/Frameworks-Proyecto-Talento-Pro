import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import type { Profile } from '../types/domain';
import { Avatar } from './Avatar';

interface ProfileCardProps {
  profile: Profile;
  isActiveUser?: boolean;
}

export function ProfileCard({ profile, isActiveUser }: ProfileCardProps) {
  return (
    <article className="card" aria-labelledby={`profile-name-${profile.id}`}>
      <div
        className="profile-cover"
        style={{ height: 68, background: profile.coverGradient }}
        aria-hidden="true"
      />
      <div className="card-body stack-sm" style={{ paddingTop: 0 }}>
        <div className="row-wrap" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Avatar src={profile.avatarUrl} name={profile.name} size={68} className="profile-avatar-md" />
          <div className="row-wrap" style={{ marginTop: '0.4rem' }}>
            {isActiveUser && <span className="badge badge-brand">Sesión activa</span>}
            {profile.openToWork && <span className="badge badge-success">Disponible</span>}
            {profile.isFictional && <span className="badge badge-neutral">Perfil ficticio</span>}
          </div>
        </div>

        <div>
          <h3 id={`profile-name-${profile.id}`} style={{ margin: 0, fontSize: '1.05rem' }}>
            <Link to={`/perfiles/${profile.id}`} style={{ color: 'var(--text-primary)' }}>
              {profile.name}
            </Link>
          </h3>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {profile.headline}
          </p>
        </div>

        <div className="row-wrap small muted" style={{ gap: '0.25rem' }}>
          <MapPin size={14} aria-hidden="true" />
          <span>{profile.location}</span>
        </div>

        <ul className="skill-list" aria-label="Habilidades principales">
          {profile.skills.slice(0, 4).map((skill) => (
            <li key={skill} className="skill-chip">
              {skill}
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '0.4rem' }}>
          <Link to={`/perfiles/${profile.id}`} className="btn btn-secondary btn-sm">
            Ver perfil completo
          </Link>
        </div>
      </div>
    </article>
  );
}
