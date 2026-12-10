import type {
  Application,
  AppStateSnapshot,
  JobOffer,
  Profile,
  RegisteredAccount
} from '../types/domain';

const STORAGE_KEY = 'talentopro_persisted_state_v2';

export interface PersistedClientState {
  profiles: Profile[];
  jobs: JobOffer[];
  applications: Application[];
  accounts: RegisteredAccount[];
  activeUserId: string | null;
  updatedAt: string;
}

export function loadPersistedState(): PersistedClientState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedClientState;
    if (
      !Array.isArray(parsed.profiles) ||
      !Array.isArray(parsed.jobs) ||
      !Array.isArray(parsed.applications)
    ) {
      return null;
    }
    return {
      ...parsed,
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : []
    };
  } catch {
    return null;
  }
}

export function savePersistedState(state: Omit<PersistedClientState, 'updatedAt'>): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PersistedClientState = {
      ...state,
      updatedAt: new Date().toISOString()
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function setSessionCookie(userId: string | null): void {
  if (typeof document === 'undefined') return;
  const value = userId ? encodeURIComponent(userId) : '__logged_out__';
  document.cookie = `talento_uid=${value}; path=/; max-age=2592000; SameSite=Lax`;
}

export function clearPersistedState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function buildMergedState(
  ssrSnapshot: AppStateSnapshot,
  persisted: PersistedClientState | null
): AppStateSnapshot {
  if (!persisted) return ssrSnapshot;

  // Enforce that predetermined preset accounts cannot remain active in client session
  const activeProfile = persisted.activeUserId
    ? persisted.profiles.find((p) => p.id === persisted.activeUserId)
    : undefined;
  const safeActiveUserId =
    activeProfile && !activeProfile.isPreset ? persisted.activeUserId : null;

  const mergeById = <T extends { id: string }>(defaults: T[], saved: T[]): T[] => {
    const savedIds = new Set(saved.map((item) => item.id));
    return [...defaults.filter((item) => !savedIds.has(item.id)), ...saved];
  };

  return {
    profiles: mergeById(ssrSnapshot.profiles, persisted.profiles),
    jobs: mergeById(ssrSnapshot.jobs, persisted.jobs),
    applications: persisted.applications,
    accounts: persisted.accounts,
    activeUserId: safeActiveUserId,
    renderedAt: ssrSnapshot.renderedAt
  };
}
