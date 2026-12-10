# Guía de contribución — TalentoPro

## Tabla de contenido

1. [¿Qué es TalentoPro?](#1-qué-es-talentopro)
2. [Tecnologías utilizadas](#2-tecnologías-utilizadas)
3. [Requisitos previos](#3-requisitos-previos)
4. [Puesta en marcha del entorno local](#4-puesta-en-marcha-del-entorno-local)
5. [Scripts disponibles](#5-scripts-disponibles)
6. [Estructura del proyecto](#6-estructura-del-proyecto)
7. [Arquitectura general](#7-arquitectura-general)
8. [Modelo de datos](#8-modelo-de-datos)
9. [Rutas de la aplicación](#9-rutas-de-la-aplicación)
10. [API del servidor](#10-api-del-servidor)
11. [Estado global y contexto (`AppContext`)](#11-estado-global-y-contexto-appcontext)
12. [Persistencia de datos](#12-persistencia-de-datos)
13. [Archivos adjuntos](#13-archivos-adjuntos)
14. [Validaciones](#14-validaciones)
15. [Ubicación (país, región y ciudad)](#15-ubicación-país-región-y-ciudad)
16. [SEO y renderizado en servidor (SSR)](#16-seo-y-renderizado-en-servidor-ssr)
17. [Estilos y diseño](#17-estilos-y-diseño)
18. [Datos de demostración](#18-datos-de-demostración)
19. [Flujo de trabajo con Git](#19-flujo-de-trabajo-con-git)
20. [Convención de ramas](#20-convención-de-ramas)
21. [Convención de commits](#21-convención-de-commits)
22. [Cómo abrir un Pull Request](#22-cómo-abrir-un-pull-request)
23. [Revisión de código](#23-revisión-de-código)
24. [Guía de estilo de código](#24-guía-de-estilo-de-código)
25. [Cómo agregar una nueva funcionalidad](#25-cómo-agregar-una-nueva-funcionalidad)
26. [Pruebas y verificación manual](#26-pruebas-y-verificación-manual)
27. [Cómo reportar errores](#27-cómo-reportar-errores)
28. [Cómo proponer mejoras](#28-cómo-proponer-mejoras)
29. [Seguridad](#29-seguridad)
30. [Limitaciones conocidas](#30-limitaciones-conocidas)
31. [Archivos que no deben subirse al repositorio](#31-archivos-que-no-deben-subirse-al-repositorio)
32. [Solución de problemas frecuentes](#32-solución-de-problemas-frecuentes)
33. [Licencia y autoría](#33-licencia-y-autoría)

---

## 1. ¿Qué es TalentoPro?

TalentoPro es una aplicación web con estilo de **red profesional y bolsa de empleo** (inspirada en plataformas como LinkedIn). Permite:

- Crear una cuenta profesional y mantener un **perfil** (presentación, experiencia, formación y habilidades).
- Explorar un **directorio de perfiles** y un **directorio de empresas**.
- **Publicar, editar, retirar y reactivar ofertas de empleo.**
- **Postularse a ofertas** con un mensaje de presentación y un archivo adjunto.
- Consultar el **historial de postulaciones** con código de confirmación.
- Iniciar y cerrar sesión, recuperar la contraseña y eliminar la cuenta.

La característica técnica central es el **renderizado en servidor (SSR) bajo demanda**: cada petición `GET` genera el HTML completo en el servidor (con `renderToString` de `react-dom/server`) y luego el navegador lo **hidrata** con React.

> TalentoPro es un proyecto **académico / de demostración**. No debe usarse tal cual en producción (ver [Limitaciones conocidas](#30-limitaciones-conocidas)).

---

## 2. Tecnologías utilizadas

| Capa | Tecnología | Versión (según `package.json`) |
| --- | --- | --- |
| Interfaz | React | ^19.1.0 |
| Enrutamiento | React Router DOM | ^7.6.0 |
| Lenguaje | TypeScript | ^5.8.3 |
| Empaquetador / dev server | Vite | ^6.3.5 |
| Plugin React para Vite | @vitejs/plugin-react | ^4.5.0 |
| Servidor HTTP | Express | ^5.1.0 |
| Ejecución de TS en Node | tsx | ^4.19.4 |
| Iconos | lucide-react | ^0.511.0 |
| Tipos | @types/node, @types/express, @types/react, @types/react-dom | ver `package.json` |

Otras tecnologías del navegador que se usan directamente: `localStorage`, `IndexedDB`, `FileReader`, `Intl.DisplayNames` y cookies.

---

## 3. Requisitos previos

- **Node.js 20 o superior.**
- **npm 10 o superior.**
- **Git** instalado y configurado con tu nombre y correo:

  ```bash
  git config --global user.name "Tu Nombre"
  git config --global user.email "tu-correo@ejemplo.com"
  ```

- Un editor con soporte para TypeScript (se recomienda Visual Studio Code).
- Conexión a internet para instalar dependencias y para el catálogo de ubicaciones y los logos de empresas.

---

## 4. Puesta en marcha del entorno local

1. **Clona el repositorio** (o haz un *fork* y clona tu copia):

   ```bash
   git clone https://github.com/<usuario>/<repositorio>.git
   cd <repositorio>
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   ```

3. **Inicia el modo desarrollo** (SSR con recarga en caliente):

   ```bash
   npm run dev
   ```

   Abre `http://localhost:3000`.

4. **Cambiar el puerto** (opcional). El servidor lee la variable `PORT`:

   ```bash
   PORT=4000 npm run dev
   ```

   En Windows (PowerShell):

   ```powershell
   $env:PORT=4000; npm run dev
   ```

5. **Compilar y ejecutar en modo producción:**

   ```bash
   npm run build
   npm start
   ```

> Si `npm run build` falla con un error sobre `@rollup/rollup-<plataforma>` (paquete opcional nativo), borra `node_modules` y `package-lock.json` en tu equipo y vuelve a ejecutar `npm install`.

---

## 5. Scripts disponibles

| Script | Comando real | Descripción |
| --- | --- | --- |
| `npm run dev` | `tsx server.ts` | Servidor Express con Vite en modo middleware; SSR con recarga en caliente. |
| `npm run build` | `build:client` + `build:server` | Genera `dist/client` y `dist/server`. |
| `npm run build:client` | `vite build --outDir dist/client --ssrManifest` | Compila el cliente y el manifiesto SSR. |
| `npm run build:server` | `vite build --ssr src/entry-server.tsx --outDir dist/server` | Compila el punto de entrada del servidor. |
| `npm start` | `tsx server.ts --prod` | Ejecuta el servidor con los artefactos de `dist/`. |
| `npm run typecheck` | `tsc --noEmit` | Verifica los tipos de TypeScript sin generar archivos. |

**Antes de abrir un Pull Request ejecuta siempre `npm run typecheck`** (y `npm run build` si es posible).

---

## 6. Estructura del proyecto

```text
talentopro_work/
├── index.html                  # Plantilla HTML con marcadores SSR
├── server.ts                   # Servidor Express: API + SSR
├── vite.config.ts              # Configuración de Vite
├── tsconfig.json               # Configuración de TypeScript (modo estricto)
├── package.json                # Dependencias y scripts
├── README.md                   # Documentación de uso
├── CONTRIBUTING.md             # Esta guía
├── .data/
│   └── store.json              # Almacén JSON del servidor (se genera en ejecución)
├── dist/                       # Artefactos de compilación (se generan)
│   ├── client/                 # HTML, JS y CSS del cliente
│   └── server/                 # entry-server.js
└── src/
    ├── entry-client.tsx        # Hidratación en el navegador (hydrateRoot)
    ├── entry-server.tsx        # Función render() para SSR (renderToString)
    ├── App.tsx                 # Definición de rutas
    ├── context/
    │   └── AppContext.tsx      # Estado global y acciones de negocio
    ├── server/
    │   └── store.ts            # Almacén de datos en memoria + disco
    ├── services/
    │   ├── attachmentDb.ts     # Archivos adjuntos en IndexedDB
    │   └── clientStorage.ts    # localStorage, cookie de sesión y mezcla de estado
    ├── types/
    │   └── domain.ts           # Interfaces y tipos del dominio
    ├── utils/
    │   ├── emailValidation.ts  # Validación de correos
    │   └── seoHead.ts          # Título y metaetiquetas por ruta
    ├── data/
    │   ├── seedData.ts         # Perfiles, ofertas y CV de demostración
    │   └── networkData.ts      # Directorio de empresas, publicaciones y figuras públicas
    ├── components/
    │   ├── Avatar.tsx
    │   ├── JobCard.tsx
    │   ├── Layout.tsx
    │   ├── NetworkFeed.tsx
    │   ├── PostalLocationField.tsx
    │   └── ProfileCard.tsx
    ├── pages/
    │   ├── HomePage.tsx
    │   ├── ProfilesDirectoryPage.tsx
    │   ├── ProfileDetailPage.tsx
    │   ├── ProfileEditPage.tsx
    │   ├── CompaniesPage.tsx
    │   ├── CompanyDetailPage.tsx
    │   ├── JobsListPage.tsx
    │   ├── JobDetailPage.tsx
    │   ├── JobFormPage.tsx
    │   ├── ApplicationsPage.tsx
    │   ├── SessionPage.tsx
    │   └── NotFoundPage.tsx
    └── styles/
        └── global.css          # Variables CSS y estilos globales
```

### Responsabilidad de cada carpeta

- **`src/pages`**: una pantalla por ruta. Reciben datos mediante el hook `useApp()`.
- **`src/components`**: piezas reutilizables sin lógica de negocio pesada.
- **`src/context`**: toda la lógica de negocio del cliente (registro, login, ofertas, postulaciones).
- **`src/server`**: lógica del almacén de datos del servidor.
- **`src/services`**: acceso a APIs del navegador (storage, IndexedDB).
- **`src/utils`**: funciones puras y pequeñas.
- **`src/data`**: datos estáticos de demostración.
- **`src/types`**: contratos de datos compartidos entre cliente y servidor.

---

## 7. Arquitectura general

```text
Navegador ──GET /ruta──▶ Express (server.ts)
                           │  1. Lee la cookie talento_uid
                           │  2. Obtiene un snapshot del almacén (serverStore)
                           │  3. Llama a render(url, snapshot)   ← entry-server.tsx
                           │  4. Inyecta <head>, HTML y window.__INITIAL_STATE__
                           ▼
                    HTML completo (SSR)
                           │
Navegador ◀────────────────┘
   │  entry-client.tsx → hydrateRoot(...)
   │  AppProvider mezcla el snapshot del servidor con localStorage
   ▼
 App interactiva ──fetch /api/*──▶ Express ──▶ serverStore ──▶ .data/store.json
```

Puntos clave:

- La plantilla `index.html` tiene tres marcadores: `<!--head-tags-->`, `<!--ssr-outlet-->` y `<!--initial-state-->`. `server.ts` los reemplaza en cada petición.
- El estado inicial se serializa con escape de `<`, `>` y `&` (`serializeStateForScript`) para evitar inyección de HTML/script.
- En **desarrollo**, Vite corre en modo middleware y el módulo `entry-server.tsx` se carga con `ssrLoadModule`. En **producción**, se sirven los archivos estáticos de `dist/client` y se importa `dist/server/entry-server.js`.
- Las peticiones que no son `GET` o que empiezan por `/api/` no pasan por el SSR.
- El código de estado HTTP (200 o 404) lo decide `buildHeadMeta`.

---

## 8. Modelo de datos

Todos los tipos viven en `src/types/domain.ts`.

### `Profile`
Perfil profesional. Campos principales: `id`, `name`, `headline`, `location`, `avatarUrl`, `coverGradient`, `demoEmail`, `countryCode?`, `postalCode?`, `summary`, `experience: ExperienceItem[]`, `education: EducationItem[]`, `skills: string[]`, `connectionsCount`, `openToWork`, `isPreset?`, `profileType?` (`'person' | 'company'`), `isFictional?`.

### `ExperienceItem` y `EducationItem`
Entradas de experiencia (`role`, `company`, `location`, `startDate`, `endDate`, `current`, `description`) y de formación (`degree`, `institution`, `startYear`, `endYear`, `description`).

### `RegisteredAccount`
Credenciales: `userId`, `email`, `password`, `createdAt`.

### `JobOffer`
Oferta de empleo: `id`, `title`, `company`, `ownerId`, `ownerName`, `location`, `countryCode?`, `postalCode?`, `modality` (`'Presencial' | 'Híbrido' | 'Remoto'`), `contractType`, `salaryRange`, `summary`, `description`, `requirements: string[]`, `status` (`'Activa' | 'Retirada'`), `createdAt`, `updatedAt`.

### `AttachmentMeta`
Metadatos del archivo: `fileId`, `name`, `size`, `type`, `lastModified`, `dataUrlFallback?`.

### `Application`
Postulación: `id`, `jobId`, `userId`, `applicantName`, `coverMessage`, datos de ubicación del postulante, `attachment`, `status` (`'Enviada' | 'En revisión'`), `confirmationCode`, `createdAt`.

### `AppStateSnapshot`
Foto del estado completo: `profiles`, `jobs`, `applications`, `accounts`, `activeUserId`, `renderedAt`. Es lo que el servidor envía al cliente.

> Si cambias un tipo, actualiza también `seedData.ts`, `store.ts`, `server.ts` y los componentes que lo usen. El compilador te avisará con `npm run typecheck`.

---

## 9. Rutas de la aplicación

Definidas en `src/App.tsx`:

| Ruta | Página | Descripción |
| --- | --- | --- |
| `/` | `HomePage` | Inicio: resumen de sesión, buscador y ofertas destacadas. |
| `/perfiles` | `ProfilesDirectoryPage` | Directorio de perfiles. |
| `/perfiles/:id` | `ProfileDetailPage` | Perfil público (SSR). |
| `/perfil/editar` | `ProfileEditPage` | Edición del perfil activo; incluye **Eliminar mi cuenta**. |
| `/empresas` | `CompaniesPage` | Directorio de empresas con búsqueda y filtro por sector. |
| `/empresas/:id` | `CompanyDetailPage` | Ficha de una empresa. |
| `/ofertas` | `JobsListPage` | Listado con búsqueda y filtros (ubicación, modalidad). |
| `/mis-ofertas` | `JobsListPage` | Ofertas publicadas por el usuario activo. |
| `/ofertas/nueva` | `JobFormPage` | Crear oferta. |
| `/ofertas/:id` | `JobDetailPage` | Detalle, retiro/reactivación y formulario de postulación. |
| `/ofertas/:id/editar` | `JobFormPage` | Editar oferta. |
| `/postulaciones` | `ApplicationsPage` | Historial de postulaciones. |
| `/sesion`, `/login` | `SessionPage` | Inicio de sesión. |
| `/registro` | `SessionPage` | Creación de cuenta. |
| `*` | `NotFoundPage` | Página no encontrada. |

Al agregar una ruta nueva:

1. Crea la página en `src/pages`.
2. Regístrala en `src/App.tsx`.
3. Añade su título y descripción en `src/utils/seoHead.ts` (si no, devolverá 404 en SSR).
4. Agrega un enlace en `Layout.tsx` si debe aparecer en la navegación.
5. Documenta la ruta en el `README.md` y en esta guía.

---

## 10. API del servidor

Definida en `server.ts`. Todas las respuestas son JSON.

| Método | Endpoint | Descripción | Códigos |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Estado del servidor, modo y hora. | 200 |
| `GET` | `/api/state` | Snapshot del estado para el usuario de la cookie. | 200 |
| `POST` | `/api/auth/register` | Registra cuenta y perfil. | 201, 400, 409 |
| `POST` | `/api/auth/login` | Inicia sesión con correo y contraseña. | 200, 400, 401 |
| `POST` | `/api/auth/reset-password` | Cambia la contraseña de un correo registrado (mín. 8 caracteres). | 200, 400, 404 |
| `DELETE` | `/api/accounts/:id` | Elimina cuenta, ofertas propias y postulaciones relacionadas. | 200, 403, 404 |
| `PUT` | `/api/profiles/:id` | Actualiza el perfil activo. | 200, 400, 403, 404, 409 |
| `POST` | `/api/jobs` | Crea una oferta. | 201, 400 |
| `PUT` | `/api/jobs/:id` | Actualiza una oferta. | 200, 400, 404 |
| `POST` | `/api/applications` | Registra una postulación (una por oferta y usuario). | 201, 400, 409 |
| `POST` | `/api/sync` | Sincroniza el estado del cliente con el servidor. | 200 |
| `POST` | `/api/reset-demo` | Restablece los datos de demostración. | 200 |

Reglas importantes de la API:

- Los perfiles con `isPreset: true` son de solo consulta: no se pueden modificar ni usar para iniciar sesión.
- Modificar o eliminar un perfil exige que la cookie `talento_uid` coincida con el `id` del recurso (si no, 403).
- El correo debe pertenecer a un proveedor admitido (ver [Validaciones](#14-validaciones)).
- La ubicación se valida con `hasValidLocation`: `countryCode` de dos letras mayúsculas y `location` no vacía.
- El cuerpo JSON admite hasta **5 MB**.

---

## 11. Estado global y contexto (`AppContext`)

`src/context/AppContext.tsx` expone el hook `useApp()` con el estado y las acciones. Principales elementos:

- **Estado:** `profiles`, `jobs`, `applications`, `accounts`, `activeUserId`, `activeUser`, `isHydrated`, `isBusy`, `renderedAt`, `toast`.
- **Acciones de cuenta:** `registerAccount`, `loginWithCredentials`, `resetPasswordForEmail`, `logout`, `deleteAccount`, `updateProfile`.
- **Acciones de ofertas:** `createJob`, `updateJob`, `toggleJobStatus`.
- **Acciones de postulaciones:** `hasAppliedToJob`, `getUserApplicationForJob`, `submitApplication`.
- **Utilidades:** `showToast`, `dismissToast`, `resetDemoData`.

Convenciones:

- La lógica de negocio va en el contexto, **no** en las páginas.
- Las acciones devuelven objetos `{ ok: boolean; error?: string }` para que la página muestre el mensaje.
- Las acciones usan `useCallback`.
- Los mensajes al usuario se muestran con `showToast('success' | 'error' | 'info', texto)`.

---

## 12. Persistencia de datos

Hay **tres niveles** de persistencia:

1. **Servidor (`.data/store.json`)**: `ServerStore` en `src/server/store.ts` mantiene los datos en memoria y los escribe a disco en cada cambio (`persistToDisk`). Si el sistema de archivos es de solo lectura, falla en silencio.
2. **Navegador (`localStorage`)**: clave `talentopro_persisted_state_v2`, gestionada por `clientStorage.ts`. Se mezcla con el snapshot del servidor mediante `buildMergedState`.
3. **IndexedDB**: base `talentopro_attachments_db`, almacén `files`, solo para archivos adjuntos.

Además, la sesión se guarda en la cookie `talento_uid` (30 días, `SameSite=Lax`). El valor `__logged_out__` indica sesión cerrada.

Reglas al tocar la persistencia:

- Si cambias la forma de los datos guardados, **sube la versión de la clave** (`_v2` → `_v3`) o escribe una migración.
- Nunca restaures una sesión de un perfil predeterminado (`isPreset`).
- No guardes archivos en `localStorage`.
- Cualquier cambio en el contexto debe quedar sincronizado con `/api/sync` o con el endpoint correspondiente.

---

## 13. Archivos adjuntos

Implementados en `src/services/attachmentDb.ts`:

- Formatos permitidos: `.pdf`, `.doc`, `.docx`, `.txt`, `.png`, `.jpg`, `.jpeg` (con sus tipos MIME).
- Tamaño máximo: **2 MB** (`MAX_ATTACHMENT_BYTES`). No se aceptan archivos vacíos.
- Funciones principales: `validateAttachmentFile`, `saveAttachmentFile`, `getAttachmentBlob`, `openAttachmentInBrowser`, `deleteAttachmentFiles`, `formatFileSize`.
- Los archivos se guardan en el navegador del usuario; el servidor solo conserva los metadatos.
- Al eliminar una cuenta o postulación se deben borrar también los archivos asociados con `deleteAttachmentFiles`.

Si necesitas aceptar un formato nuevo, actualiza **a la vez** `ALLOWED_EXTENSIONS`, `ALLOWED_MIME_TYPES`, el texto del error y la documentación.

---

## 14. Validaciones

- **Correo (`src/utils/emailValidation.ts`)**: formato válido **y** dominio de una lista de proveedores comunes (Gmail, Hotmail, Outlook, Yahoo, iCloud, Proton, entre otros). Se valida en cliente y en servidor. Para admitir otro proveedor, agrégalo a `COMMON_EMAIL_PROVIDERS`.
- **Contraseña**: mínimo 8 caracteres al restablecerla.
- **Duplicados**: no se permiten dos cuentas o perfiles con el mismo correo; no se permite postularse dos veces a la misma oferta.
- **Ubicación**: país ISO de dos letras y ubicación no vacía.
- **Archivos**: ver sección anterior.

Toda validación nueva debe existir **en el cliente (para dar buen mensaje) y en el servidor (para seguridad)**.

---

## 15. Ubicación (país, región y ciudad)

El componente `PostalLocationField` permite elegir:

1. **País**: lista de códigos ISO 3166-1 alfa-2; los nombres se muestran en español con `Intl.DisplayNames`.
2. **Estado / provincia / región**: se consulta al servicio público `countriesnow.space` (`/countries/states`). Si no hay datos o falla la red, se muestra un campo de texto manual.
3. **Municipio / ciudad**: se consulta `/countries/state/cities` con la misma lógica de respaldo.

El valor final se guarda como `"Ciudad, Región, País"`. La disponibilidad de datos depende del proveedor externo.

> Nota: el `README.md` menciona la validación por código postal (Zippopotam.us); el componente actual usa el catálogo de `countriesnow.space` y no exige código postal. Si trabajas en esta parte, mantén el README y el código alineados.

---

## 16. SEO y renderizado en servidor (SSR)

`src/utils/seoHead.ts` genera `<title>`, `<meta name="description">` y el favicon para cada ruta, y decide el código HTTP:

- Perfiles y ofertas existentes → 200 con título y descripción dinámicos.
- Perfiles u ofertas inexistentes y rutas desconocidas → **404**.

Reglas:

- Todo texto dinámico pasa por `escapeHtml`.
- Si agregas una ruta, agrégala también aquí.
- Los componentes deben poder renderizarse en el servidor: **no uses `window`, `document`, `localStorage` ni `indexedDB` durante el render**. Úsalos solo dentro de `useEffect` o manejadores de eventos, o protégelos con `typeof window !== 'undefined'`.
- El HTML del servidor y el del primer render del cliente deben coincidir para evitar errores de hidratación (no uses `Date.now()` ni `Math.random()` en el render).

---

## 17. Estilos y diseño

- Un único archivo: `src/styles/global.css`, importado en `entry-client.tsx`.
- Los colores, radios y sombras están definidos como **variables CSS** en `:root` (`--brand`, `--bg-surface`, `--text-primary`, `--danger`, `--radius-md`, etc.). Úsalas en lugar de valores fijos.
- La paleta principal es azul (`--brand: #0a66c2`), con estados de éxito, advertencia y peligro.
- Mantén el diseño **responsivo** y accesible: etiquetas `label` en formularios, `role="alert"` en errores, contraste suficiente y navegación por teclado.
- Los iconos provienen de `lucide-react`.

---

## 18. Datos de demostración

- `src/data/seedData.ts` contiene perfiles (`SEED_PROFILES`), ofertas (`SEED_JOBS`), un CV de ejemplo en base64 (`DEMO_CV_DATA_URL`), postulaciones iniciales vacías y `DEFAULT_ACTIVE_USER_ID = null`.
- `src/data/networkData.ts` contiene el directorio de empresas (`COMPANY_DIRECTORY`), publicaciones de la red (`NETWORK_POSTS`) y listas de figuras públicas y personas de demostración.
- Los perfiles predeterminados son **solo de consulta**; para probar la sesión hay que registrar una cuenta propia.
- Las figuras públicas y empresas son **referencias informativas**: no son cuentas oficiales ni implican afiliación. Revisa periódicamente los cargos y enlaces.
- Para restablecer los datos usa `POST /api/reset-demo` o borra `.data/store.json` y el `localStorage` del navegador.

---

## 19. Flujo de trabajo con Git

Usamos un flujo basado en **ramas de funcionalidad** y **Pull Requests**:

1. Haz un *fork* (si no eres integrante) o clona el repositorio.
2. Sincroniza tu copia con `main`:

   ```bash
   git checkout main
   git pull origin main
   ```

3. Crea una rama:

   ```bash
   git checkout -b feat/nombre-corto
   ```

4. Trabaja en cambios pequeños y enfocados; haz commits frecuentes.
5. Verifica:

   ```bash
   npm run typecheck
   npm run build
   ```

6. Sube tu rama y abre un Pull Request:

   ```bash
   git push -u origin feat/nombre-corto
   ```

7. Atiende los comentarios de la revisión.
8. Cuando se apruebe, se integra a `main`.

**No hagas commits directos a `main`** una vez que el equipo esté trabajando con Pull Requests.

---

## 20. Convención de ramas

| Prefijo | Uso | Ejemplo |
| --- | --- | --- |
| `feat/` | Nueva funcionalidad | `feat/filtro-salario` |
| `fix/` | Corrección de errores | `fix/hidratacion-perfil` |
| `docs/` | Documentación | `docs/actualizar-readme` |
| `style/` | Estilos sin cambio de lógica | `style/botones-formulario` |
| `refactor/` | Reestructuración interna | `refactor/contexto-ofertas` |
| `chore/` | Mantenimiento, dependencias | `chore/actualizar-vite` |

Usa minúsculas, guiones y nombres cortos y descriptivos.

---

## 21. Convención de commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/es/):

```text
<tipo>(<alcance opcional>): <descripción en imperativo>

[cuerpo opcional]

[pie opcional]
```

Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `chore`.

Ejemplos:

```text
feat(ofertas): agregar filtro por modalidad
fix(sesion): evitar restaurar perfiles predeterminados
docs(readme): documentar rutas del directorio de empresas
refactor(contexto): extraer validación de postulaciones
chore: actualizar dependencias de desarrollo
```

Buenas prácticas:

- Una idea por commit.
- Descripción de máximo ~72 caracteres, sin punto final.
- Explica el **porqué** en el cuerpo si no es evidente.
- Nunca incluyas contraseñas, tokens ni datos personales.

---

## 22. Cómo abrir un Pull Request

Incluye en la descripción:

```markdown
## Resumen
¿Qué cambia y por qué?

## Tipo de cambio
- [ ] Nueva funcionalidad
- [ ] Corrección de error
- [ ] Documentación
- [ ] Refactorización / estilos

## Cómo probarlo
1. Pasos concretos…

## Lista de verificación
- [ ] `npm run typecheck` pasa sin errores
- [ ] `npm run build` funciona
- [ ] Probé la ruta afectada con SSR (recargando la página)
- [ ] Actualicé README / CONTRIBUTING si era necesario
- [ ] No subí `node_modules`, `dist` ni `.data`
- [ ] Incluí capturas de pantalla si hay cambios visuales
```

Un buen PR es **pequeño**, tiene un objetivo claro y se puede revisar en pocos minutos.

---

## 23. Revisión de código

Quien revisa debe comprobar:

- Que el cambio resuelve lo que dice resolver.
- Que no rompe el SSR (uso indebido de APIs del navegador).
- Que las validaciones existen en cliente y servidor.
- Que los tipos son correctos y no se usa `any` sin justificación.
- Que el código sigue la guía de estilo.
- Que se actualizó la documentación.
- Que no se exponen datos sensibles.

Quien revisa debe ser amable y específico; quien recibe la revisión debe agradecer y responder a cada comentario.

---

## 24. Guía de estilo de código

**TypeScript**

- El proyecto usa `strict`, `noUnusedLocals` y `noUnusedParameters`: no dejes variables ni parámetros sin usar.
- Tipa las props de los componentes y los valores de retorno de las funciones públicas.
- Usa `import type` para importar solo tipos.
- Evita `any`; prefiere `unknown` y estrecha el tipo.
- Usa `const` por defecto, y `let` solo si reasignas.

**React**

- Componentes funcionales con hooks; un componente por archivo, nombrado en `PascalCase`.
- Páginas terminan en `Page` (`JobsListPage`); componentes reutilizables van en `components`.
- Evita lógica de negocio en el JSX; muévela al contexto o a `utils`.
- Incluye `key` estable en listas (usa `id`, no el índice).
- Usa `useMemo` y `useCallback` cuando tengan sentido, no por costumbre.

**Nombres**

- Variables y funciones: `camelCase`. Tipos e interfaces: `PascalCase`. Constantes globales: `MAYUS_CON_GUION_BAJO`.
- Archivos de componentes: `PascalCase.tsx`; utilidades y servicios: `camelCase.ts`.

**Formato**

- Indentación de 2 espacios, comillas simples, punto y coma al final.
- Líneas razonablemente cortas.
- Textos de la interfaz en **español**.

**Comentarios**

- Comenta el *porqué*, no el *qué*.
- Elimina el código comentado antes de hacer commit.

---

## 25. Cómo agregar una nueva funcionalidad

Ejemplo: agregar un campo nuevo a las ofertas (por ejemplo, `department`).

1. **Tipos:** añade el campo a `JobOffer` en `src/types/domain.ts`.
2. **Datos de ejemplo:** actualiza `SEED_JOBS` en `seedData.ts`.
3. **Contexto:** incluye el campo en `JobInput`, `createJob` y `updateJob` (`AppContext.tsx`).
4. **Servidor:** valida el campo en `POST /api/jobs` y `PUT /api/jobs/:id` (`server.ts`) y guárdalo en `store.ts` si hace falta.
5. **Interfaz:** agrega el campo en `JobFormPage.tsx`, y muéstralo en `JobCard.tsx` y `JobDetailPage.tsx`.
6. **Búsqueda/filtros:** si aplica, incorpóralo en `JobsListPage.tsx`.
7. **Persistencia:** si el formato guardado cambia, sube la versión de la clave en `clientStorage.ts`.
8. **Documentación:** actualiza `README.md` y esta guía.
9. **Verificación:** `npm run typecheck`, `npm run build` y prueba manual con recarga de página.

---

## 26. Pruebas y verificación manual

Actualmente el proyecto **no incluye pruebas automatizadas**; la verificación se hace con el compilador y manualmente. Agregar pruebas (por ejemplo, con Vitest y Testing Library) es una contribución muy bienvenida.

**Lista de verificación manual:**

- [ ] `npm run typecheck` sin errores.
- [ ] `npm run dev` inicia sin errores en consola.
- [ ] Recargar cada ruta modificada (SSR) y comprobar que el contenido aparece sin errores de hidratación.
- [ ] Registrar una cuenta nueva, cerrar sesión e iniciar sesión de nuevo.
- [ ] Intentar registrar un correo repetido o de un dominio no admitido.
- [ ] Editar el perfil y confirmar que persiste tras recargar.
- [ ] Crear, editar, retirar y reactivar una oferta.
- [ ] Postularse con un archivo válido; probar uno de más de 2 MB y uno de formato no permitido.
- [ ] Abrir el archivo adjunto desde **Mis postulaciones**.
- [ ] Intentar postularse dos veces a la misma oferta.
- [ ] Eliminar la cuenta y comprobar que se borran sus ofertas y postulaciones.
- [ ] Visitar una URL inexistente y comprobar el 404.
- [ ] Probar en pantalla de escritorio y móvil.
- [ ] `npm run build` y `npm start` funcionan.

---

## 27. Cómo reportar errores

Abre un *issue* con:

- **Título claro** y breve.
- **Pasos para reproducirlo**, numerados.
- **Resultado esperado** y **resultado obtenido**.
- **Entorno:** sistema operativo, navegador y versión, versión de Node.js.
- **Capturas o mensajes de error** de la consola (sin datos personales).
- Si ocurre en SSR, indica la ruta exacta y si pasa también tras navegar desde dentro de la aplicación.

---

## 28. Cómo proponer mejoras

Abre un *issue* describiendo:

- El problema o necesidad.
- La solución propuesta y alternativas consideradas.
- Impacto en rutas, datos o API.
- Si estás dispuesto a implementarla.

Para cambios grandes, conversa primero antes de escribir código para evitar trabajo duplicado.

**Ideas de contribución:**

- Pruebas automatizadas (unitarias y de extremo a extremo).
- Contraseñas con hash y sesiones seguras en el servidor.
- Base de datos real en lugar de `store.json`.
- Paginación en directorios y ofertas.
- Mejoras de accesibilidad y modo oscuro.
- Internacionalización (inglés/español).
- Notificaciones y mensajería entre usuarios.
- Estado de postulaciones gestionado por quien publica la oferta.

---

## 29. Seguridad

- **No publiques vulnerabilidades en issues públicos.** Repórtalas de forma privada a las personas responsables del repositorio.
- No subas contraseñas, tokens, claves de API ni datos reales de personas.
- `.data/store.json` puede contener cuentas y contraseñas de prueba: **está excluido del repositorio**.
- Escapa siempre el contenido dinámico que se inserta en HTML (`escapeHtml`, `serializeStateForScript`).
- Valida en el servidor todo lo que llegue del cliente.

---

## 30. Limitaciones conocidas

TalentoPro es una **demostración académica**. Antes de usarlo en producción habría que resolver, como mínimo:

- Las contraseñas se guardan **en texto plano** y se comparan directamente: se necesita hash (bcrypt/argon2).
- La sesión se identifica con una cookie simple (`talento_uid`) sin firma: se necesitan sesiones seguras o tokens firmados.
- No hay verificación de correo electrónico real.
- El endpoint `POST /api/sync` reemplaza datos del servidor con los del cliente sin autenticación; debe protegerse o eliminarse.
- `POST /api/jobs`, `PUT /api/jobs/:id` y `POST /api/applications` no comprueban que la cookie coincida con el propietario.
- El almacén es un archivo JSON: no escala ni soporta concurrencia.
- Los adjuntos viven solo en el navegador de quien los sube.
- La ubicación depende de un servicio externo gratuito sin garantía de disponibilidad.
- Los logos de empresas se cargan desde servicios externos y pueden fallar.
- No hay pruebas automatizadas.

Las contribuciones que ayuden a resolver estos puntos son especialmente valiosas.

---

## 31. Archivos que no deben subirse al repositorio

Crea un archivo `.gitignore` en la raíz con:

```gitignore
# Dependencias
node_modules/

# Compilación
dist/

# Datos generados en ejecución (pueden incluir cuentas de prueba)
.data/

# Variables de entorno
.env
.env.*

# Registros
*.log
npm-debug.log*

# Sistema y editores
.DS_Store
Thumbs.db
.vscode/
.idea/
```

> `package-lock.json` **sí** debe subirse para que todos instalen las mismas versiones.

---

## 32. Solución de problemas frecuentes

| Problema | Causa probable | Solución |
| --- | --- | --- |
| `Cannot find module @rollup/rollup-...` | Paquete nativo opcional faltante (instalado en otro sistema operativo). | Borra `node_modules` y `package-lock.json` y ejecuta `npm install`. |
| El puerto 3000 está ocupado | Otra aplicación lo usa. | Ejecuta con `PORT=4000 npm run dev`. |
| Error de hidratación en consola | El HTML del servidor difiere del cliente. | Evita `window`, fechas o aleatorios durante el render. |
| `npm start` muestra página en blanco o error | No existe `dist/`. | Ejecuta `npm run build` antes. |
| Los cambios de datos no se ven | Datos guardados en `localStorage` o `.data/store.json`. | Borra ambos o usa `POST /api/reset-demo`. |
| No carga la lista de regiones/ciudades | Servicio externo caído o sin internet. | Escribe la región y la ciudad manualmente. |
| No puedo iniciar sesión con un perfil de la red | Son perfiles predeterminados de solo consulta. | Registra tu propia cuenta. |
| El correo es rechazado | Dominio fuera de la lista admitida. | Usa Gmail, Outlook, Hotmail, Yahoo, iCloud o Proton. |
| El archivo adjunto es rechazado | Formato no permitido, vacío o mayor de 2 MB. | Usa PDF, DOC, DOCX, TXT, PNG o JPG de hasta 2 MB. |
| Errores de tipos al compilar | Variables sin usar o tipos incompatibles. | Ejecuta `npm run typecheck` y corrige cada aviso. |

---

## 33. Licencia y autoría

Este proyecto se desarrolla con fines académicos. Antes de reutilizarlo o redistribuirlo, consulta con las personas autoras del repositorio. Si el repositorio incluye un archivo `LICENSE`, ese texto prevalece.

Al enviar una contribución aceptas que tu aporte pueda distribuirse bajo los mismos términos que el resto del proyecto.

---

¿Dudas? Abre un *issue* o contacta a las personas responsables del repositorio. ¡Gracias por ayudar a mejorar TalentoPro!
