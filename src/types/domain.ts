export type JobModality = 'Presencial' | 'Híbrido' | 'Remoto';

export type JobStatus = 'Activa' | 'Retirada';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  startYear: string;
  endYear: string;
  description: string;
}

export interface Profile {
  id: string;
  name: string;
  headline: string;
  location: string;
  avatarUrl: string;
  coverGradient: string;
  demoEmail: string;
  countryCode?: string;
  postalCode?: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  connectionsCount: number;
  openToWork: boolean;
  isPreset?: boolean;
  profileType?: 'person' | 'company';
  isFictional?: boolean;
}

export interface RegisteredAccount {
  userId: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface JobOffer {
  id: string;
  title: string;
  company: string;
  ownerId: string;
  ownerName: string;
  location: string;
  countryCode?: string;
  postalCode?: string;
  modality: JobModality;
  contractType: string;
  salaryRange: string;
  summary: string;
  description: string;
  requirements: string[];
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AttachmentMeta {
  fileId: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
  /** Data URL fallback for demo attachments or small files */
  dataUrlFallback?: string;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  applicantName: string;
  coverMessage: string;
  applicantLocation?: string;
  applicantCountryCode?: string;
  applicantPostalCode?: string;
  attachment: AttachmentMeta;
  status: 'Enviada' | 'En revisión';
  confirmationCode: string;
  createdAt: string;
}

export interface AppStateSnapshot {
  profiles: Profile[];
  jobs: JobOffer[];
  applications: Application[];
  accounts: RegisteredAccount[];
  activeUserId: string | null;
  renderedAt: string;
}
