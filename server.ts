import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express from 'express';
import { DEFAULT_ACTIVE_USER_ID } from './src/data/seedData';
import { resolveActiveUserFromCookies, serverStore } from './src/server/store';
import type { Application, JobOffer, Profile, RegisteredAccount } from './src/types/domain';
import { isSupportedEmailAddress } from './src/utils/emailValidation';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.argv.includes('--prod') || process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT ?? 3000);

function hasValidLocation(countryCode: string | undefined, location: string | undefined): boolean {
  return Boolean(countryCode && /^[A-Z]{2}$/.test(countryCode) && location?.trim());
}

function serializeStateForScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

async function createAppServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // API endpoints (simulated backend + SSR store synchronization)
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ssr: true, mode: isProd ? 'production' : 'development', now: new Date().toISOString() });
  });

  app.get('/api/state', (req, res) => {
    const activeUserId = resolveActiveUserFromCookies(req.headers.cookie);
    res.json(serverStore.getSnapshot(activeUserId));
  });

  app.post('/api/auth/register', async (req, res) => {
    const { profile, account } = (req.body ?? {}) as {
      profile?: Profile;
      account?: RegisteredAccount;
    };
    if (!profile || !account || !profile.id || !account.email || !isSupportedEmailAddress(account.email) || !account.password || !hasValidLocation(profile.countryCode, profile.location)) {
      res.status(400).json({ error: 'Datos de registro incompletos.' });
      return;
    }
    const result = serverStore.registerAccount(profile, account);
    if (!result.ok) {
      res.status(409).json({ error: result.error });
      return;
    }
    res.status(201).json({ profile: result.profile });
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = (req.body ?? {}) as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: 'Ingresa correo y contraseña.' });
      return;
    }
    const result = serverStore.loginWithCredentials(email, password);
    if (!result.ok) {
      res.status(401).json({ error: result.error });
      return;
    }
    res.json({ profile: result.profile });
  });

  app.post('/api/auth/reset-password', (req, res) => {
    const { email, newPassword } = (req.body ?? {}) as { email?: string; newPassword?: string };
    if (!email || !isSupportedEmailAddress(email) || !newPassword || newPassword.length < 8) {
      res.status(400).json({ error: 'Correo o nueva contraseña inválidos.' });
      return;
    }
    const result = serverStore.resetPasswordForEmail(email, newPassword);
    if (!result.ok) {
      res.status(404).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/accounts/:id', (req, res) => {
    if (resolveActiveUserFromCookies(req.headers.cookie) !== req.params.id) { res.status(403).json({ error: 'No tienes permiso para eliminar esta cuenta.' }); return; }
    const deleted = serverStore.deleteAccount(req.params.id);
    if (!deleted) { res.status(404).json({ error: 'Cuenta no encontrada o no eliminable.' }); return; }
    res.json({ ok: true });
  });


  app.put('/api/profiles/:id', async (req, res) => {
    const profileId = req.params.id;
    if (resolveActiveUserFromCookies(req.headers.cookie) !== profileId) { res.status(403).json({ error: 'No tienes permiso para modificar este perfil.' }); return; }
    const payload = req.body as Profile;
    if (!payload || payload.id !== profileId) {
      res.status(400).json({ error: 'Datos de perfil inválidos.' });
      return;
    }
    const existing = serverStore.getProfile(profileId);
    if (!existing) {
      res.status(404).json({ error: 'Perfil no encontrado.' });
      return;
    }
    if (existing.isPreset) {
      res.status(403).json({ error: 'Los perfiles predeterminados no pueden modificarse.' });
      return;
    }
    if (!isSupportedEmailAddress(payload.demoEmail)) { res.status(400).json({ error: 'Correo no admitido.' }); return; }
    if (!hasValidLocation(payload.countryCode, payload.location)) { res.status(400).json({ error: 'Selecciona un país y una ubicación.' }); return; }
    const updated = serverStore.updateProfile(profileId, payload);
    if (!updated) { res.status(409).json({ error: 'Ese correo ya está asociado a otra cuenta o perfil.' }); return; }
    res.json(updated);
  });

  app.post('/api/jobs', async (req, res) => {
    const payload = req.body as JobOffer;
    if (!payload || !payload.id || !payload.title || !hasValidLocation(payload.countryCode, payload.location)) {
      res.status(400).json({ error: 'Datos de oferta o ubicación inválidos.' });
      return;
    }
    const created = serverStore.createJob(payload);
    res.status(201).json(created);
  });

  app.put('/api/jobs/:id', async (req, res) => {
    const jobId = req.params.id;
    const payload = req.body as JobOffer;
    const existingJob = serverStore.getJob(jobId);
    const locationIsValid = payload?.countryCode && payload?.location?.trim()
      ? hasValidLocation(payload.countryCode, payload.location)
      : Boolean(existingJob && existingJob.location === payload?.location);
    if (!payload || payload.id !== jobId || !locationIsValid) {
      res.status(400).json({ error: 'Datos de oferta o ubicación inválidos.' });
      return;
    }
    const updated = serverStore.updateJob(jobId, payload);
    if (!updated) {
      res.status(404).json({ error: 'Oferta no encontrada.' });
      return;
    }
    res.json(updated);
  });

  app.post('/api/applications', async (req, res) => {
    const payload = req.body as Application;
    if (!payload || !payload.jobId || !payload.userId || !hasValidLocation(payload.applicantCountryCode, payload.applicantLocation)) {
      res.status(400).json({ error: 'Datos de postulación o ubicación inválidos.' });
      return;
    }
    const result = serverStore.addApplication(payload);
    if (!result.ok) {
      res.status(409).json({ error: result.error });
      return;
    }
    res.status(201).json(result.application);
  });

  app.post('/api/sync', (req, res) => {
    serverStore.syncClientState(req.body ?? {});
    res.json({ ok: true });
  });

  app.post('/api/reset-demo', (_req, res) => {
    serverStore.resetDemo();
    res.json(serverStore.getSnapshot(DEFAULT_ACTIVE_USER_ID));
  });

  let vite: Awaited<ReturnType<typeof import('vite')['createServer']>> | undefined;

  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom'
    });
    app.use(vite.middlewares);
  } else {
    const clientDist = path.resolve(__dirname, 'dist/client');
    app.use(express.static(clientDist, { index: false }));
  }

  // Request-time Server-Side Rendering (SSR) handler
  app.use(async (req, res, next) => {
    if (req.method !== 'GET') return next();
    if (req.originalUrl.startsWith('/api/')) return next();

    try {
      const url = req.originalUrl;
      const activeUserId = resolveActiveUserFromCookies(req.headers.cookie);
      const initialState = serverStore.getSnapshot(activeUserId);

      let template: string;
      let renderFn: (
        url: string,
        state: typeof initialState
      ) => { html: string; headTags: string; statusCode: number };

      if (!isProd && vite) {
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, rawTemplate);
        const mod = await vite.ssrLoadModule('/src/entry-server.tsx');
        renderFn = mod.render;
      } else {
        template = fs.readFileSync(path.resolve(__dirname, 'dist/client/index.html'), 'utf-8');
        const serverEntryUrl = pathToFileURL(path.resolve(__dirname, 'dist/server/entry-server.js')).href;
        const mod = await import(serverEntryUrl);
        renderFn = mod.render;
      }

      const { html, headTags, statusCode } = renderFn(url, initialState);
      const stateScript = `<script>window.__INITIAL_STATE__=${serializeStateForScript(initialState)};</script>`;

      const finalHtml = template
        .replace('<!--head-tags-->', headTags)
        .replace('<!--ssr-outlet-->', html)
        .replace('<!--initial-state-->', stateScript);

      res
        .status(statusCode)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store'
        })
        .end(finalHtml);
    } catch (err) {
      if (vite && err instanceof Error) {
        vite.ssrFixStacktrace(err);
      }
      console.error('Error en renderizado SSR:', err);
      res.status(500).send('Error interno al renderizar la página en el servidor.');
    }
  });

  app.listen(port, () => {
    console.log(`TalentoPro SSR activo en http://localhost:${port} (${isProd ? 'producción' : 'desarrollo'})`);
  });
}

createAppServer();
