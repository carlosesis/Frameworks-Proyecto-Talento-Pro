import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { HomePage } from './pages/HomePage';
import { JobDetailPage } from './pages/JobDetailPage';
import { JobFormPage } from './pages/JobFormPage';
import { JobsListPage } from './pages/JobsListPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProfileDetailPage } from './pages/ProfileDetailPage';
import { ProfileEditPage } from './pages/ProfileEditPage';
import { ProfilesDirectoryPage } from './pages/ProfilesDirectoryPage';
import { SessionPage } from './pages/SessionPage';
import type { AppStateSnapshot } from './types/domain';

export function App({ initialState }: { initialState: AppStateSnapshot }) {
  return (
    <AppProvider initialState={initialState}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/perfiles" element={<ProfilesDirectoryPage />} />
          <Route path="/empresas" element={<CompaniesPage />} />
          <Route path="/empresas/:id" element={<CompanyDetailPage />} />
          <Route path="/perfiles/:id" element={<ProfileDetailPage />} />
          <Route path="/perfil/editar" element={<ProfileEditPage />} />
          <Route path="/ofertas" element={<JobsListPage initialTab="all" />} />
          <Route path="/mis-ofertas" element={<JobsListPage initialTab="mine" />} />
          <Route path="/ofertas/nueva" element={<JobFormPage mode="create" />} />
          <Route path="/ofertas/:id" element={<JobDetailPage />} />
          <Route path="/ofertas/:id/editar" element={<JobFormPage mode="edit" />} />
          <Route path="/postulaciones" element={<ApplicationsPage />} />
          <Route path="/sesion" element={<SessionPage initialTab="login" />} />
          <Route path="/login" element={<SessionPage initialTab="login" />} />
          <Route path="/registro" element={<SessionPage initialTab="register" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </AppProvider>
  );
}
