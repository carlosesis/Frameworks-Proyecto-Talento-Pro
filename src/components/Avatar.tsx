import { useState } from 'react';

interface AvatarProps {
  src?: string;
  fallbackSrc?: string;
  name: string;
  size?: number;
  className?: string;
  rounded?: boolean;
}

export function Avatar({ src, fallbackSrc, name, size = 44, className = '', rounded = true }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase()).join('') || 'TP';
  const imageSrc = failed && fallbackSrc && !fallbackFailed ? fallbackSrc : src;
  if (!imageSrc || (failed && (!fallbackSrc || fallbackFailed))) {
    return <span className={`avatar-fallback ${rounded ? 'avatar-round' : ''} ${className}`} style={{ width:size, height:size, minWidth:size, fontSize: Math.max(12, size * 0.28) }} aria-label={`Avatar de ${name}`} title={name}>{initials}</span>;
  }
  return <img src={imageSrc} alt="" width={size} height={size} className={className} onError={() => { if (!failed) setFailed(true); else setFallbackFailed(true); }} style={{ width:size, height:size, minWidth:size, objectFit:'cover', borderRadius: rounded ? '50%' : 12 }} />;
}
