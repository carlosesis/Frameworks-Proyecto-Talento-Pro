import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import type { AppStateSnapshot } from './types/domain';
import './styles/global.css';

declare global {
  interface Window {
    __INITIAL_STATE__?: AppStateSnapshot;
  }
}

const initialState: AppStateSnapshot = window.__INITIAL_STATE__ ?? {
  profiles: [],
  jobs: [],
  applications: [],
  accounts: [],
  activeUserId: null,
  renderedAt: new Date().toISOString()
};

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <BrowserRouter>
      <App initialState={initialState} />
    </BrowserRouter>
  </StrictMode>
);
