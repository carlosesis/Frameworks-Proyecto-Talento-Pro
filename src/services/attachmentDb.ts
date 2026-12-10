import type { AttachmentMeta } from '../types/domain';

const DB_NAME = 'talentopro_attachments_db';
const DB_VERSION = 1;
const STORE_NAME = 'files';

export const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024; // 2 MB

export const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx', '.txt', '.png', '.jpg', '.jpeg'];

export const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'image/png',
  'image/jpeg'
]);

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(2)} MB`;
}

export function validateAttachmentFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime = file.type ? ALLOWED_MIME_TYPES.has(file.type) : false;

  if (!hasAllowedExt && !hasAllowedMime) {
    return `Formato no permitido (${file.name}). Usa PDF, DOC, DOCX, TXT, PNG o JPG.`;
  }
  if (file.size === 0) {
    return 'El archivo seleccionado está vacío (0 bytes).';
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return `El archivo supera el límite de 2 MB (${formatFileSize(file.size)}).`;
  }
  return null;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible en este entorno'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Error abriendo IndexedDB'));
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('No se pudo leer el archivo'));
    reader.readAsDataURL(file);
  });
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/data:([^;]+)/);
  const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export async function saveAttachmentFile(file: File): Promise<AttachmentMeta> {
  const fileId = `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  let dataUrlFallback: string | undefined;

  if (file.size <= 512 * 1024) {
    try {
      dataUrlFallback = await fileToDataUrl(file);
    } catch {
      dataUrlFallback = undefined;
    }
  }

  try {
    const buffer = await file.arrayBuffer();
    const storableBlob = new Blob([buffer], { type: file.type || 'application/octet-stream' });
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(storableBlob, fileId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('No se pudo guardar el archivo'));
    });
    db.close();
  } catch {
    if (!dataUrlFallback) {
      dataUrlFallback = await fileToDataUrl(file);
    }
  }

  return {
    fileId,
    name: file.name,
    size: file.size,
    type: file.type || 'application/octet-stream',
    lastModified: file.lastModified,
    dataUrlFallback
  };
}

export async function getAttachmentBlob(meta: AttachmentMeta): Promise<Blob | null> {
  try {
    const db = await openDatabase();
    const stored = await new Promise<Blob | File | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(meta.fileId);
      req.onsuccess = () => resolve(req.result as Blob | File | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (stored instanceof Blob) {
      return stored;
    }
  } catch {
    // Fallback below
  }

  if (meta.dataUrlFallback) {
    return dataUrlToBlob(meta.dataUrlFallback);
  }
  return null;
}

export async function openAttachmentInBrowser(meta: AttachmentMeta): Promise<{ ok: boolean; error?: string }> {
  const blob = await getAttachmentBlob(meta);
  if (!blob) {
    return {
      ok: false,
      error: 'No se encontró el archivo guardado en este navegador.'
    };
  }

  const blobUrl = URL.createObjectURL(blob);
  const canOpenInline =
    meta.type === 'application/pdf' ||
    meta.type.startsWith('text/') ||
    meta.type.startsWith('image/') ||
    /\.(pdf|txt|png|jpg|jpeg)$/i.test(meta.name);

  if (canOpenInline) {
    const opened = window.open(blobUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      // If popup blocker prevented new tab, trigger direct download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = meta.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  } else {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = meta.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  return { ok: true };
}

/** Remove attachment blobs owned by applications deleted with an account. */
export async function deleteAttachmentFiles(fileIds: string[]): Promise<void> {
  const ids = [...new Set(fileIds.filter(Boolean))];
  if (!ids.length) return;
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    ids.forEach((id) => store.delete(id));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('No se pudieron eliminar los adjuntos.'));
  });
  db.close();
}
