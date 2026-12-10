# TalentoPro — Plataforma Profesional y de Empleo (React + SSR)

Aplicación web estilo red profesional (inspirada en LinkedIn) desarrollada con **React 19**, **React Router**, **TypeScript**, **Vite** y **Express** con **renderizado en servidor bajo demanda (SSR)** mediante `react-dom/server` (`renderToString`).

## Requisitos previos

- Node.js 20 o superior (probado en Node v26.13.0)
- npm 10 o superior

## Puesta en marcha

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Ejecutar en modo desarrollo (SSR con recarga en caliente):
   ```bash
   npm run dev
   ```
   Abrir en el navegador: `http://localhost:3000`

3. Compilar y ejecutar en modo producción (SSR compilado):
   ```bash
   npm run build
   npm start
   ```

4. Verificación de tipos TypeScript:
   ```bash
   npm run typecheck
   ```

## Rutas principales (SSR directo en servidor)

- `/` — Inicio con resumen de sesión activa, buscador y ofertas destacadas.
- `/perfiles` — Directorio de perfiles profesionales.
- `/perfiles/:id` — Perfil profesional público renderizado en servidor (nombre, foto, presentación, experiencia, formación, habilidades y vacantes publicadas).
- `/perfil/editar` — Edición del perfil del usuario activo con validación de formularios.
- `/ofertas` — Listado de ofertas con búsqueda por texto y filtros por ubicación y modalidad.
- `/mis-ofertas` — Gestión de ofertas publicadas por el usuario activo.
- `/ofertas/nueva` y `/ofertas/:id/editar` — Creación y edición de ofertas.
- `/ofertas/:id` — Detalle de oferta renderizado en servidor, retiro/reactivación por el responsable y formulario de postulación con archivo adjunto.
- `/postulaciones` — Historial de postulaciones del usuario activo con confirmación y apertura de archivos adjuntos.
- `/sesion` y `/login` — Inicio de sesión con cuenta registrada.
- `/registro` — Creación de nueva cuenta profesional (los perfiles predeterminados de la red son solo de consulta pública y no permiten acceso).

## Persistencia y adjuntos

- **Renderizado en servidor (SSR) real**: cada petición HTTP `GET` ejecuta `render()` en `server.ts` + `src/entry-server.tsx`, enviando el HTML completo de la página antes de hidratar en el cliente.
- **Conservación de cambios**: las modificaciones de perfiles, ofertas, sesión y postulaciones se guardan en `localStorage` en el navegador (además de sincronizarse con el almacén del servidor `/api/*`) para mantenerse tras recargar la página.
- **Archivos adjuntos**: los documentos seleccionados al postularse (`.pdf`, `.doc`, `.docx`, `.txt`, `.png`, `.jpg`, hasta 2 MB) se almacenan en `IndexedDB` del navegador para poder abrirlos o descargarlos posteriormente.
- **Datos de prueba**: incluye un documento ficticio en `demo-files/cv-ejemplo.txt` para pruebas rápidas.

## Validación de identidad y ubicación (actualización)

- El formulario de registro, la edición del perfil, la publicación de vacantes y la postulación solicitan país, código postal y una ciudad elegida de los resultados de búsqueda. El catálogo de países usa códigos ISO 3166-1 alpha-2 y los nombres se muestran en español.
- La consulta de códigos postales se realiza desde el servidor mediante el servicio público Zippopotam.us. La disponibilidad de códigos postales depende de la cobertura de ese proveedor; si no encuentra el código, la interfaz no permite guardar una ciudad escrita manualmente.
- Cambiar el correo en el perfil actualiza también el correo de acceso de la cuenta, con comprobación de duplicados.
- La opción **Eliminar mi cuenta** borra el perfil, credenciales, ofertas propias, postulaciones relacionadas y adjuntos locales de esas postulaciones.
- Se añadieron nombres de empresas conocidas como sugerencias para las vacantes y una sección de figuras públicas (empresarios y jefes de Estado). Son referencias informativas: no son cuentas oficiales, no implican afiliación ni representan vacantes verificadas. Los datos de cargos públicos deben revisarse periódicamente.

> Nota: el proyecto sigue siendo una demostración. Para producción se necesita autenticación real con sesiones seguras, contraseñas con hash, verificación de correo y un proveedor de geocodificación/postal con SLA y cobertura contractual.

## Actualización del directorio (v3)

- Se incorpora la ruta `/empresas` y un acceso en la navegación principal.
- El directorio muestra empresas reales de distintos sectores, país, actividad, referente público asociado y enlace a su sitio oficial.
- Incluye búsqueda por empresa, sector, país, referente y actividad, además de filtro por sector.
- Incluye un apartado editorial de personas públicas (empresarios y jefes de Estado). Estas fichas son referencias informativas, no cuentas ni perfiles oficiales de TalentoPro.
- El selector de ciudad muestra siempre un desplegable después de validar el código postal, incluso cuando el servicio devuelve una sola localidad.

### Comprobaciones

- `npm run typecheck`: correcto.
- `npm run build`: no pudo completarse en este entorno porque falta el paquete opcional nativo `@rollup/rollup-linux-x64-gnu` dentro de las dependencias instaladas. Instala dependencias en el sistema destino con `npm install` antes de compilar.
