/**
 * Convertit et compresse n'importe quelle photo (JPG, PNG, WebP, AVIF,
 * photos iPhone .HEIC/.HEIF, ou JPEG renommés en .HEIC)
 * en JPEG léger compatible Chrome, Safari, Edge, Firefox, iOS et Android
 * et stockable durablement dans localStorage.
 */

const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;
const HEIC_REGEX = /\.(heic|heif)$/i;
const HEIC_BRANDS = ['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'hevm', 'hevs', 'mif1', 'msf1'];

async function readHeaderBytes(file) {
  try {
    const buffer = await file.slice(0, 16).arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function bytesMatchStandardImage(bytes) {
  if (!bytes || bytes.length < 12) return false;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return true; // JPEG
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return true; // PNG
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return true; // GIF
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return true; // WebP
  }
  return false;
}

function bytesMatchHeic(bytes) {
  if (!bytes || bytes.length < 12) return false;
  const box = String.fromCharCode(bytes[4], bytes[5], bytes[6], bytes[7]);
  if (box !== 'ftyp') return false;
  const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]).toLowerCase();
  return HEIC_BRANDS.includes(brand);
}

export function isHeicExtensionOrMime(file) {
  const type = (file.type || '').toLowerCase();
  return (
    type === 'image/heic' ||
    type === 'image/heif' ||
    type === 'image/heic-sequence' ||
    type === 'image/heif-sequence' ||
    HEIC_REGEX.test(file.name || '')
  );
}

export function isSupportedImageFile(file, headerBytes = null) {
  const type = (file.type || '').toLowerCase();
  return (
    type.startsWith('image/') ||
    isHeicExtensionOrMime(file) ||
    ALLOWED_EXTENSIONS.test(file.name || '') ||
    bytesMatchStandardImage(headerBytes) ||
    bytesMatchHeic(headerBytes)
  );
}

function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
    reader.readAsDataURL(blob);
  });
}

function compressImageBlob(blob, maxDimension = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      try {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0B0B0C';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Format image non lisible nativement par le navigateur.'));
    };

    img.src = objectUrl;
  });
}

export async function processUploadedPhoto(file, onStatus) {
  const headerBytes = await readHeaderBytes(file);

  if (!isSupportedImageFile(file, headerBytes)) {
    throw new Error(
      'Format non reconnu. Sélectionnez une image JPG, PNG, WebP, AVIF ou HEIC/HEIF.'
    );
  }

  // 1. Tenter le décodage natif d'abord (instant pour JPEG/PNG/WebP, JPEG renommé .HEIC, et Safari HEIC)
  try {
    if (onStatus) onStatus('Optimisation de la photo...');
    return await compressImageBlob(file, 900, 0.8);
  } catch {
    // Le navigateur ne sait pas décoder ce format nativement : on tente heic2any ci-dessous
  }

  // 2. Conversion HEIC → JPEG via heic2any (pour Chrome/Firefox/Windows sur vrai fichier HEIC)
  let workingBlob = file;
  try {
    if (onStatus) onStatus('Conversion du format iPhone (HEIC)...');
    const heicModule = await import('heic2any');
    const heic2any = heicModule.default || heicModule;
    const converted = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.86,
    });
    workingBlob = Array.isArray(converted) ? converted[0] : converted;
  } catch (err) {
    const msg = String(err?.message || err || '');
    if (msg.toLowerCase().includes('already browser readable') || err?.code === 1) {
      workingBlob = file;
    } else {
      throw new Error(
        'Ce fichier HEIC récent n’a pas pu être converti automatiquement. Sur iPhone : Partager → Enregistrer dans Fichiers ou exportez en JPG puis réessayez.'
      );
    }
  }

  if (onStatus) onStatus('Optimisation de la photo...');
  try {
    return await compressImageBlob(workingBlob, 900, 0.8);
  } catch {
    return await readBlobAsDataUrl(workingBlob);
  }
}
