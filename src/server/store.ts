import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_ACTIVE_USER_ID,
  SEED_APPLICATIONS,
  SEED_JOBS,
  SEED_PROFILES
} from '../data/seedData';
import type {
  Application,
  AppStateSnapshot,
  JobOffer,
  Profile,
  RegisteredAccount
} from '../types/domain';

interface StoreData {
  profiles: Profile[];
  jobs: JobOffer[];
  applications: Application[];
  accounts: RegisteredAccount[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

function cloneSeed(): StoreData {
  return {
    profiles: structuredClone(SEED_PROFILES),
    jobs: structuredClone(SEED_JOBS),
    applications: structuredClone(SEED_APPLICATIONS),
    accounts: []
  };
}

class ServerStore {
  private data: StoreData;

  constructor() {
    this.data = this.loadFromDisk() ?? cloneSeed();
  }

  private loadFromDisk(): StoreData | null {
    try {
      if (!fs.existsSync(DATA_FILE)) return null;
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as StoreData;
      if (
        Array.isArray(parsed.profiles) &&
        Array.isArray(parsed.jobs) &&
        Array.isArray(parsed.applications)
      ) {
        return {
          ...parsed,
          accounts: Array.isArray(parsed.accounts) ? parsed.accounts : []
        };
      }
      return null;
    } catch {
      return null;
    }
  }

  private persistToDisk(): void {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch {
      // Safe fallback when running on read-only filesystem
    }
  }

  getSnapshot(activeUserId: string | null): AppStateSnapshot {
    return {
      profiles: structuredClone(this.data.profiles),
      jobs: structuredClone(this.data.jobs),
      applications: structuredClone(this.data.applications),
      accounts: structuredClone(this.data.accounts),
      activeUserId,
      renderedAt: new Date().toISOString()
    };
  }

  getProfile(id: string): Profile | undefined {
    return this.data.profiles.find((p) => p.id === id);
  }

  getJob(id: string): JobOffer | undefined {
    return this.data.jobs.find((job) => job.id === id);
  }

  registerAccount(
    profile: Profile,
    account: RegisteredAccount
  ): { ok: boolean; profile?: Profile; account?: RegisteredAccount; error?: string } {
    const emailLower = account.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(emailLower)) {
      return { ok: false, error: 'Ingresa una dirección de correo electrónico válida.' };
    }
    const conflict =
      this.data.accounts.some((a) => a.email.toLowerCase() === emailLower) ||
      this.data.profiles.some((p) => p.demoEmail.toLowerCase() === emailLower);

    if (conflict) {
      return { ok: false, error: 'Ya existe un perfil o cuenta registrada con ese correo.' };
    }

    const cleanProfile: Profile = {
      ...structuredClone(profile),
      isPreset: false
    };
    this.data.profiles.push(cleanProfile);
    this.data.accounts.push(structuredClone(account));
    this.persistToDisk();
    return { ok: true, profile: cleanProfile, account };
  }

  resetPasswordForEmail(email: string, newPassword: string): { ok: boolean; error?: string } {
    const normalized = email.trim().toLowerCase();
    const account = this.data.accounts.find((item) => item.email.toLowerCase() === normalized);
    if (!account) return { ok: false, error: 'No existe una cuenta registrada con ese correo.' };
    if (newPassword.length < 8) return { ok: false, error: 'La contraseña debe tener al menos 8 caracteres.' };
    account.password = newPassword;
    this.persistToDisk();
    return { ok: true };
  }

  loginWithCredentials(
    email: string,
    password: string
  ): { ok: boolean; profile?: Profile; error?: string } {
    const normalized = email.trim().toLowerCase();
    const matchedPreset = this.data.profiles.find(
      (p) => p.isPreset && p.demoEmail.toLowerCase() === normalized
    );
    if (matchedPreset) {
      return {
        ok: false,
        error:
          'Ese correo pertenece a un perfil predeterminado de la red. Registra tu propia cuenta para iniciar sesión.'
      };
    }

    const account = this.data.accounts.find((a) => a.email.toLowerCase() === normalized);
    if (!account || account.password !== password) {
      return { ok: false, error: 'Correo o contraseña incorrectos.' };
    }

    const profile = this.data.profiles.find((p) => p.id === account.userId);
    if (!profile) {
      return { ok: false, error: 'No se encontró el perfil asociado a esta cuenta.' };
    }
    return { ok: true, profile };
  }

  updateProfile(id: string, updated: Profile): Profile | null {
    const idx = this.data.profiles.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    if (this.data.profiles[idx].isPreset) {
      return null;
    }
    const normalizedEmail = updated.demoEmail.trim().toLowerCase();
    const conflict = this.data.accounts.some(a => a.userId !== id && a.email.toLowerCase() === normalizedEmail) || this.data.profiles.some(p => p.id !== id && p.demoEmail.toLowerCase() === normalizedEmail);
    if (conflict) return null;
    this.data.profiles[idx] = { ...structuredClone(updated), demoEmail: normalizedEmail, isPreset: false };
    this.data.accounts = this.data.accounts.map(a => a.userId === id ? { ...a, email: normalizedEmail } : a);
    this.data.jobs = this.data.jobs.map((job) =>
      job.ownerId === id ? { ...job, ownerName: updated.name } : job
    );
    this.persistToDisk();
    return this.data.profiles[idx];
  }

  deleteAccount(id: string): boolean {
    const profile = this.data.profiles.find(p => p.id === id);
    if (!profile || profile.isPreset) return false;
    const ownedJobIds = this.data.jobs.filter(j => j.ownerId === id).map(j => j.id);
    this.data.profiles = this.data.profiles.filter(p => p.id !== id);
    this.data.accounts = this.data.accounts.filter(a => a.userId !== id);
    this.data.jobs = this.data.jobs.filter(j => j.ownerId !== id);
    this.data.applications = this.data.applications.filter(a => a.userId !== id && !ownedJobIds.includes(a.jobId));
    this.persistToDisk();
    return true;
  }

  createJob(job: JobOffer): JobOffer {
    this.data.jobs.unshift(structuredClone(job));
    this.persistToDisk();
    return job;
  }

  updateJob(id: string, updated: JobOffer): JobOffer | null {
    const idx = this.data.jobs.findIndex((j) => j.id === id);
    if (idx === -1) return null;
    this.data.jobs[idx] = structuredClone(updated);
    this.persistToDisk();
    return this.data.jobs[idx];
  }

  addApplication(application: Application): { ok: boolean; application?: Application; error?: string } {
    const duplicate = this.data.applications.some(
      (app) => app.jobId === application.jobId && app.userId === application.userId
    );
    if (duplicate) {
      return { ok: false, error: 'Ya enviaste una postulación para esta oferta.' };
    }
    this.data.applications.unshift(structuredClone(application));
    this.persistToDisk();
    return { ok: true, application };
  }

  syncClientState(payload: Partial<StoreData>): void {
    if (Array.isArray(payload.profiles) && payload.profiles.length > 0) {
      this.data.profiles = structuredClone(payload.profiles);
    }
    if (Array.isArray(payload.jobs)) {
      this.data.jobs = structuredClone(payload.jobs);
    }
    if (Array.isArray(payload.applications)) {
      this.data.applications = structuredClone(payload.applications);
    }
    if (Array.isArray(payload.accounts)) {
      this.data.accounts = structuredClone(payload.accounts);
    }
    this.persistToDisk();
  }

  resetDemo(): StoreData {
    this.data = cloneSeed();
    this.persistToDisk();
    return this.data;
  }
}

export const serverStore = new ServerStore();

export function resolveActiveUserFromCookies(cookieHeader?: string): string | null {
  if (!cookieHeader) return DEFAULT_ACTIVE_USER_ID;
  const parts = cookieHeader.split(';').map((c) => c.trim());
  const entry = parts.find((p) => p.startsWith('talento_uid='));
  if (!entry) return DEFAULT_ACTIVE_USER_ID;
  const rawValue = decodeURIComponent(entry.slice('talento_uid='.length));
  if (rawValue === '__logged_out__') return null;
  const profile = serverStore.getProfile(rawValue);
  // Only restore sessions belonging to user-created accounts, never preset network profiles
  return profile && !profile.isPreset ? rawValue : null;
}
