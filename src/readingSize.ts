export type ReadingSizeId = 'standard' | 'comfort' | 'large';

export const READING_SIZE_PRESETS: Record<
  ReadingSizeId,
  { id: ReadingSizeId; px: 16 | 18 | 20; label: string }
> = {
  standard: { id: 'standard', px: 16, label: '標準 16px' },
  comfort: { id: 'comfort', px: 18, label: '舒適 18px' },
  large: { id: 'large', px: 20, label: '加大 20px' },
};

const STORAGE_KEY = 'kana-reading-size';

function isReadingSizeId(value: unknown): value is ReadingSizeId {
  return value === 'standard' || value === 'comfort' || value === 'large';
}

export function getInitialReadingSize(): ReadingSizeId {
  const search = typeof window !== 'undefined' ? window.location?.search ?? '' : '';
  const fromUrl = new URLSearchParams(search).get('readingSize');
  if (isReadingSizeId(fromUrl)) return fromUrl;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isReadingSizeId(stored)) return stored;
  } catch {
    // Fallback to standard default when storage is blocked
  }
  return 'standard';
}

export function applyReadingSize(size: ReadingSizeId) {
  if (typeof document !== 'undefined') {
    if (size === 'comfort') {
      document.documentElement.removeAttribute('data-reading-size');
    } else {
      document.documentElement.setAttribute('data-reading-size', size);
    }
  }
  try {
    localStorage.setItem(STORAGE_KEY, size);
  } catch {
    // Ignore storage write errors
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('readingsizechange', { detail: size }));
  }
}
