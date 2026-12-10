import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { deleteAttachmentFiles, saveAttachmentFile } from '../services/attachmentDb';
import {
  buildMergedState,
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
  setSessionCookie
} from '../services/clientStorage';
import type {
  Application,
  AppStateSnapshot,
  JobModality,
  JobOffer,
  Profile,
  RegisteredAccount
} from '../types/domain';

export interface ToastMessage {
  id: string;
  kind: 'success' | 'error' | 'info';
  text: string;
}

export interface JobInput {
  title: string;
  company: string;
  location: string;
  countryCode: string;
  modality: JobModality;
  contractType: string;
  salaryRange: string;
  summary: string;
  description: string;
  requirements: string[];
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  headline: string;
  location: string;
  countryCode: string;
  avatarUrl: string;
  summary: string;
  skills: string[];
}

interface AppContextValue {
  profiles: Profile[];
  jobs: JobOffer[];
  applications: Application[];
  accounts: RegisteredAccount[];
  activeUserId: string | null;
  activeUser: Profile | null;
  isHydrated: boolean;
  isBusy: boolean;
  renderedAt: string;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (kind: ToastMessage['kind'], text: string) => void;
  registerAccount: (
    input: RegisterInput
  ) => Promise<{ ok: boolean; profile?: Profile; error?: string }>;
  resetPasswordForEmail: (email: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  loginWithCredentials: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; profile?: Profile; error?: string }>;
  logout: () => void;
  deleteAccount: () => Promise<{ ok: boolean; error?: string }>;
  updateProfile: (updated: Profile) => Promise<{ ok: boolean; error?: string }>;
  createJob: (input: JobInput) => Promise<{ ok: boolean; job?: JobOffer; error?: string }>;
  updateJob: (jobId: string, input: JobInput) => Promise<{ ok: boolean; job?: JobOffer; error?: string }>;
  toggleJobStatus: (jobId: string) => Promise<{ ok: boolean; error?: string }>;
  submitApplication: (
    jobId: string,
    coverMessage: string,
    file: File,
    applicantLocation: string,
    applicantCountryCode: string,
    applicantPostalCode: string
  ) => Promise<{ ok: boolean; application?: Application; error?: string }>;
  hasAppliedToJob: (jobId: string) => boolean;
  getUserApplicationForJob: (jobId: string) => Application | undefined;
  resetDemoData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

const pauseBriefly = () => new Promise<void>((resolve) => setTimeout(resolve, 160));

export function AppProvider({
  initialState,
  children
}: {
  initialState: AppStateSnapshot;
  children: React.ReactNode;
}) {
  const [profiles, setProfiles] = useState<Profile[]>(initialState.profiles);
  const [jobs, setJobs] = useState<JobOffer[]>(initialState.jobs);
  const [applications, setApplications] = useState<Application[]>(initialState.applications);
  const [accounts, setAccounts] = useState<RegisteredAccount[]>(initialState.accounts ?? []);
  const [activeUserId, setActiveUserId] = useState<string | null>(initialState.activeUserId);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((kind: ToastMessage['kind'], text: string) => {
    setToast({ id: String(Date.now()), kind, text });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Hydrate client persistence from localStorage without breaking SSR hydration
  useEffect(() => {
    const persisted = loadPersistedState();
    if (persisted) {
      const merged = buildMergedState(initialState, persisted);
      setProfiles(merged.profiles);
      setJobs(merged.jobs);
      setApplications(merged.applications);
      setAccounts(merged.accounts);
      setActiveUserId(merged.activeUserId);
      setSessionCookie(merged.activeUserId);

      // Best-effort sync to running SSR server so direct reloads reflect client state too
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profiles: merged.profiles,
          jobs: merged.jobs,
          applications: merged.applications,
          accounts: merged.accounts
        })
      }).catch(() => undefined);
    } else {
      savePersistedState({
        profiles: initialState.profiles,
        jobs: initialState.jobs,
        applications: initialState.applications,
        accounts: initialState.accounts ?? [],
        activeUserId: initialState.activeUserId
      });
      setSessionCookie(initialState.activeUserId);
    }
    setIsHydrated(true);
  }, [initialState]);

  const persistAll = useCallback(
    (
      nextProfiles: Profile[],
      nextJobs: JobOffer[],
      nextApps: Application[],
      nextAccounts: RegisteredAccount[],
      nextUserId: string | null
    ) => {
      savePersistedState({
        profiles: nextProfiles,
        jobs: nextJobs,
        applications: nextApps,
        accounts: nextAccounts,
        activeUserId: nextUserId
      });
    },
    []
  );

  const activeUser = useMemo(() => {
    if (!activeUserId) return null;
    const found = profiles.find((p) => p.id === activeUserId);
    return found && !found.isPreset ? found : null;
  }, [activeUserId, profiles]);

  const registerAccount = useCallback(
    async (
      input: RegisterInput
    ): Promise<{ ok: boolean; profile?: Profile; error?: string }> => {
      const emailClean = input.email.trim().toLowerCase();
      const conflict =
        accounts.some((a) => a.email.toLowerCase() === emailClean) ||
        profiles.some((p) => p.demoEmail.toLowerCase() === emailClean);

      if (conflict) {
        return {
          ok: false,
          error: 'Ya existe un perfil o cuenta registrada con ese correo electrónico.'
        };
      }

      setIsBusy(true);
      try {
        await pauseBriefly();
        const slugBase = slugifyId(input.name) || 'usuario';
        const userId = `${slugBase}-${Date.now().toString(36)}`;
        const newProfile: Profile = {
          id: userId,
          name: input.name.trim(),
          headline: input.headline.trim(),
          location: input.location.trim(),
          countryCode: input.countryCode,
          avatarUrl: input.avatarUrl || '/avatars/user-blue.svg',
          coverGradient: 'linear-gradient(120deg, #0a66c2 0%, #1d4ed8 60%, #0f172a 100%)',
          demoEmail: emailClean,
          summary:
            input.summary.trim() ||
            `Profesional en ${input.location.trim()} interesado/a en nuevas oportunidades de crecimiento y colaboración.`,
          experience: [],
          education: [],
          skills: input.skills.length > 0 ? input.skills : ['Comunicación', 'Trabajo en equipo'],
          connectionsCount: 1,
          openToWork: true,
          isPreset: false
        };

        const newAccount: RegisteredAccount = {
          userId,
          email: emailClean,
          password: input.password,
          createdAt: new Date().toISOString()
        };

        const nextProfiles = [...profiles, newProfile];
        const nextAccounts = [...accounts, newAccount];
        setProfiles(nextProfiles);
        setAccounts(nextAccounts);
        setActiveUserId(userId);
        setSessionCookie(userId);
        persistAll(nextProfiles, jobs, applications, nextAccounts, userId);

        await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: newProfile, account: newAccount })
        }).catch(() => undefined);

        showToast('success', `¡Cuenta creada! Bienvenido/a, ${newProfile.name}.`);
        return { ok: true, profile: newProfile };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, applications, jobs, persistAll, profiles, showToast]
  );

  const resetPasswordForEmail = useCallback(
    async (email: string, newPassword: string): Promise<{ ok: boolean; error?: string }> => {
      const normalized = email.trim().toLowerCase();
      if (newPassword.length < 8) return { ok: false, error: 'La contraseña debe tener al menos 8 caracteres.' };
      const accountIndex = accounts.findIndex((account) => account.email.toLowerCase() === normalized);
      if (accountIndex < 0) return { ok: false, error: 'No existe una cuenta registrada con ese correo.' };
      const nextAccounts = accounts.map((account, index) =>
        index === accountIndex ? { ...account, password: newPassword } : account
      );
      setAccounts(nextAccounts);
      persistAll(profiles, jobs, applications, nextAccounts, activeUserId);
      await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalized, newPassword })
      }).catch(() => undefined);
      showToast('success', 'Contraseña actualizada en esta demostración.');
      return { ok: true };
    },
    [accounts, activeUserId, applications, jobs, persistAll, profiles, showToast]
  );

  const loginWithCredentials = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: boolean; profile?: Profile; error?: string }> => {
      setIsBusy(true);
      try {
        await pauseBriefly();
        const normalized = email.trim().toLowerCase();

        const presetMatch = profiles.find(
          (p) => p.isPreset && p.demoEmail.toLowerCase() === normalized
        );
        if (presetMatch) {
          return {
            ok: false,
            error:
              'Ese correo pertenece a un perfil predeterminado de la red. Crea tu propia cuenta para iniciar sesión.'
          };
        }

        const matchedAccount = accounts.find((a) => a.email.toLowerCase() === normalized);
        if (!matchedAccount || matchedAccount.password !== password) {
          return {
            ok: false,
            error: 'Correo o contraseña incorrectos. Verifica tus datos o crea una cuenta nueva.'
          };
        }

        const targetProfile = profiles.find((p) => p.id === matchedAccount.userId);
        if (!targetProfile || targetProfile.isPreset) {
          return { ok: false, error: 'No se pudo cargar el perfil asociado a esta cuenta.' };
        }

        setActiveUserId(targetProfile.id);
        setSessionCookie(targetProfile.id);
        persistAll(profiles, jobs, applications, accounts, targetProfile.id);

        await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: normalized, password })
        }).catch(() => undefined);

        showToast('success', `Sesión iniciada como ${targetProfile.name}.`);
        return { ok: true, profile: targetProfile };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, applications, jobs, persistAll, profiles, showToast]
  );

  const logout = useCallback(() => {
    setActiveUserId(null);
    setSessionCookie(null);
    persistAll(profiles, jobs, applications, accounts, null);
    showToast('info', 'Has cerrado sesión. Ahora navegas como visitante.');
  }, [accounts, applications, jobs, persistAll, profiles, showToast]);

  const deleteAccount = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    if (!activeUser) return { ok: false, error: 'No hay una cuenta activa para eliminar.' };
    setIsBusy(true);
    try {
      const response = await fetch(`/api/accounts/${encodeURIComponent(activeUser.id)}`, { method: 'DELETE' });
      if (!response.ok && response.status !== 404) {
        const data = await response.json().catch(() => ({}));
        return { ok: false, error: data.error || 'No se pudo eliminar la cuenta.' };
      }
      const nextProfiles = profiles.filter(p => p.id !== activeUser.id);
      const nextAccounts = accounts.filter(a => a.userId !== activeUser.id);
      const ownedJobIds = jobs.filter(j => j.ownerId === activeUser.id).map(j => j.id);
      const nextJobs = jobs.filter(j => j.ownerId !== activeUser.id);
      const deletedApps = applications.filter(a => a.userId === activeUser.id || ownedJobIds.includes(a.jobId));
      await deleteAttachmentFiles(deletedApps.map(a => a.attachment.fileId)).catch(() => undefined);
      const nextApps = applications.filter(a => a.userId !== activeUser.id && !ownedJobIds.includes(a.jobId));
      setProfiles(nextProfiles); setAccounts(nextAccounts); setJobs(nextJobs); setApplications(nextApps); setActiveUserId(null); setSessionCookie(null);
      persistAll(nextProfiles, nextJobs, nextApps, nextAccounts, null);
      showToast('success', 'Tu cuenta y sus datos asociados se han eliminado.');
      return { ok: true };
    } finally { setIsBusy(false); }
  }, [activeUser, accounts, applications, jobs, persistAll, profiles, showToast]);

  const updateProfile = useCallback(
    async (updated: Profile): Promise<{ ok: boolean; error?: string }> => {
      if (!activeUser || updated.id !== activeUser.id || updated.isPreset) {
        return { ok: false, error: 'Solo puedes editar tu propio perfil con sesión activa.' };
      }
      setIsBusy(true);
      try {
        await pauseBriefly();
        const cleanUpdated: Profile = { ...updated, isPreset: false, demoEmail: updated.demoEmail.trim().toLowerCase() };
        const emailConflict = accounts.some((a) => a.userId !== activeUser.id && a.email.toLowerCase() === cleanUpdated.demoEmail) || profiles.some((p) => p.id !== activeUser.id && p.demoEmail.toLowerCase() === cleanUpdated.demoEmail);
        if (emailConflict) return { ok: false, error: 'Ese correo ya está asociado a otra cuenta o perfil.' };
        const nextAccounts = accounts.map((a) => a.userId === activeUser.id ? { ...a, email: cleanUpdated.demoEmail } : a);
        const nextProfiles = profiles.map((p) => (p.id === cleanUpdated.id ? cleanUpdated : p));
        const nextJobs = jobs.map((j) =>
          j.ownerId === cleanUpdated.id ? { ...j, ownerName: cleanUpdated.name } : j
        );
        setProfiles(nextProfiles);
        setJobs(nextJobs);
        persistAll(nextProfiles, nextJobs, applications, nextAccounts, activeUser.id);

        const response = await fetch(`/api/profiles/${encodeURIComponent(cleanUpdated.id)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cleanUpdated)
        });
        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          return { ok: false, error: data.error || 'No se pudo sincronizar el cambio de correo con la cuenta.' };
        }

        showToast('success', 'Tu perfil y el correo de inicio de sesión se actualizaron correctamente.');
        return { ok: true };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, activeUser, applications, jobs, persistAll, profiles, showToast]
  );

  const createJob = useCallback(
    async (input: JobInput): Promise<{ ok: boolean; job?: JobOffer; error?: string }> => {
      if (!activeUser) {
        return { ok: false, error: 'Debes iniciar sesión para publicar una oferta.' };
      }
      setIsBusy(true);
      try {
        await pauseBriefly();
        const now = new Date().toISOString();
        const baseSlug = slugifyId(input.title) || 'oferta';
        const newJob: JobOffer = {
          id: `${baseSlug}-${Date.now().toString(36)}`,
          title: input.title.trim(),
          company: input.company.trim(),
          ownerId: activeUser.id,
          ownerName: activeUser.name,
          location: input.location.trim(),
          countryCode: input.countryCode,
          modality: input.modality,
          contractType: input.contractType.trim() || 'Jornada completa',
          salaryRange: input.salaryRange.trim() || 'A convenir',
          summary: input.summary.trim(),
          description: input.description.trim(),
          requirements: input.requirements,
          status: 'Activa',
          createdAt: now,
          updatedAt: now
        };

        const nextJobs = [newJob, ...jobs];
        setJobs(nextJobs);
        persistAll(profiles, nextJobs, applications, accounts, activeUser.id);

        await fetch('/api/jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newJob)
        }).catch(() => undefined);

        showToast('success', `Oferta "${newJob.title}" publicada correctamente.`);
        return { ok: true, job: newJob };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, activeUser, applications, jobs, persistAll, profiles, showToast]
  );

  const updateJob = useCallback(
    async (jobId: string, input: JobInput): Promise<{ ok: boolean; job?: JobOffer; error?: string }> => {
      if (!activeUser) {
        return { ok: false, error: 'Debes iniciar sesión para editar ofertas.' };
      }
      const existing = jobs.find((j) => j.id === jobId);
      if (!existing) {
        return { ok: false, error: 'La oferta no existe.' };
      }
      if (existing.ownerId !== activeUser.id) {
        return { ok: false, error: 'Solo el responsable de la oferta puede editarla.' };
      }
      setIsBusy(true);
      try {
        await pauseBriefly();
        const updated: JobOffer = {
          ...existing,
          title: input.title.trim(),
          company: input.company.trim(),
          location: input.location.trim(),
          countryCode: input.countryCode,
          modality: input.modality,
          contractType: input.contractType.trim() || existing.contractType,
          salaryRange: input.salaryRange.trim() || existing.salaryRange,
          summary: input.summary.trim(),
          description: input.description.trim(),
          requirements: input.requirements,
          updatedAt: new Date().toISOString()
        };

        const nextJobs = jobs.map((j) => (j.id === jobId ? updated : j));
        setJobs(nextJobs);
        persistAll(profiles, nextJobs, applications, accounts, activeUser.id);

        await fetch(`/api/jobs/${encodeURIComponent(jobId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated)
        }).catch(() => undefined);

        showToast('success', 'Cambios guardados en la oferta.');
        return { ok: true, job: updated };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, activeUser, applications, jobs, persistAll, profiles, showToast]
  );

  const toggleJobStatus = useCallback(
    async (jobId: string): Promise<{ ok: boolean; error?: string }> => {
      if (!activeUser) {
        return { ok: false, error: 'Debes iniciar sesión para gestionar tus ofertas.' };
      }
      const existing = jobs.find((j) => j.id === jobId);
      if (!existing) {
        return { ok: false, error: 'Oferta no encontrada.' };
      }
      if (existing.ownerId !== activeUser.id) {
        return { ok: false, error: 'No tienes permisos para modificar esta oferta.' };
      }
      setIsBusy(true);
      try {
        await pauseBriefly();
        const nextStatus = existing.status === 'Activa' ? 'Retirada' : 'Activa';
        const updated: JobOffer = {
          ...existing,
          status: nextStatus,
          updatedAt: new Date().toISOString()
        };
        const nextJobs = jobs.map((j) => (j.id === jobId ? updated : j));
        setJobs(nextJobs);
        persistAll(profiles, nextJobs, applications, accounts, activeUser.id);

        await fetch(`/api/jobs/${encodeURIComponent(jobId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated)
        }).catch(() => undefined);

        showToast(
          'info',
          nextStatus === 'Retirada'
            ? `Oferta "${updated.title}" retirada del listado activo.`
            : `Oferta "${updated.title}" reactivada.`
        );
        return { ok: true };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, activeUser, applications, jobs, persistAll, profiles, showToast]
  );

  const hasAppliedToJob = useCallback(
    (jobId: string): boolean => {
      if (!activeUser) return false;
      return applications.some((app) => app.jobId === jobId && app.userId === activeUser.id);
    },
    [activeUser, applications]
  );

  const getUserApplicationForJob = useCallback(
    (jobId: string): Application | undefined => {
      if (!activeUser) return undefined;
      return applications.find((app) => app.jobId === jobId && app.userId === activeUser.id);
    },
    [activeUser, applications]
  );

  const submitApplication = useCallback(
    async (
      jobId: string,
      coverMessage: string,
      file: File,
      applicantLocation: string,
      applicantCountryCode: string,
      applicantPostalCode: string
    ): Promise<{ ok: boolean; application?: Application; error?: string }> => {
      if (!activeUser) {
        return { ok: false, error: 'Debes iniciar sesión para postularte a una oferta.' };
      }
      const job = jobs.find((j) => j.id === jobId);
      if (!job) {
        return { ok: false, error: 'La oferta ya no está disponible.' };
      }
      if (job.ownerId === activeUser.id) {
        return { ok: false, error: 'No puedes postularte a una oferta publicada por ti.' };
      }
      if (job.status !== 'Activa') {
        return { ok: false, error: 'Esta oferta fue retirada y no acepta nuevas postulaciones.' };
      }
      if (applications.some((app) => app.jobId === jobId && app.userId === activeUser.id)) {
        return { ok: false, error: 'Ya enviaste una postulación para esta oferta.' };
      }

      setIsBusy(true);
      try {
        await pauseBriefly();
        const attachmentMeta = await saveAttachmentFile(file);
        const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
        const newApp: Application = {
          id: `app-${Date.now().toString(36)}`,
          jobId,
          userId: activeUser.id,
          applicantName: activeUser.name,
          coverMessage: coverMessage.trim(),
          applicantLocation: applicantLocation.trim(),
          applicantCountryCode,
          applicantPostalCode: applicantPostalCode.trim(),
          attachment: attachmentMeta,
          status: 'Enviada',
          confirmationCode: `TP-2026-${codeSuffix}`,
          createdAt: new Date().toISOString()
        };

        const nextApps = [newApp, ...applications];
        setApplications(nextApps);
        persistAll(profiles, jobs, nextApps, accounts, activeUser.id);

        const serverSafeApp: Application = {
          ...newApp,
          attachment: {
            ...newApp.attachment,
            dataUrlFallback:
              newApp.attachment.dataUrlFallback && newApp.attachment.dataUrlFallback.length < 200_000
                ? newApp.attachment.dataUrlFallback
                : undefined
          }
        };

        await fetch('/api/applications', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serverSafeApp)
        }).catch(() => undefined);

        showToast('success', `Postulación enviada con éxito (${newApp.confirmationCode}).`);
        return { ok: true, application: newApp };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error al procesar el archivo adjunto.';
        showToast('error', msg);
        return { ok: false, error: msg };
      } finally {
        setIsBusy(false);
      }
    },
    [accounts, activeUser, applications, jobs, persistAll, profiles, showToast]
  );

  const resetDemoData = useCallback(async () => {
    setIsBusy(true);
    try {
      clearPersistedState();
      const res = await fetch('/api/reset-demo', { method: 'POST' });
      if (res.ok) {
        const data = (await res.json()) as AppStateSnapshot;
        setProfiles(data.profiles);
        setJobs(data.jobs);
        setApplications(data.applications);
        setAccounts(data.accounts ?? []);
        setActiveUserId(data.activeUserId);
        setSessionCookie(data.activeUserId);
        savePersistedState({
          profiles: data.profiles,
          jobs: data.jobs,
          applications: data.applications,
          accounts: data.accounts ?? [],
          activeUserId: data.activeUserId
        });
      }
      showToast('info', 'Plataforma restablecida al estado inicial.');
    } finally {
      setIsBusy(false);
    }
  }, [showToast]);

  const value: AppContextValue = {
    profiles,
    jobs,
    applications,
    accounts,
    activeUserId,
    activeUser,
    isHydrated,
    isBusy,
    renderedAt: initialState.renderedAt,
    toast,
    dismissToast,
    showToast,
    registerAccount,
    resetPasswordForEmail,
    loginWithCredentials,
    logout,
    deleteAccount,
    updateProfile,
    createJob,
    updateJob,
    toggleJobStatus,
    submitApplication,
    hasAppliedToJob,
    getUserApplicationForJob,
    resetDemoData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return ctx;
}
