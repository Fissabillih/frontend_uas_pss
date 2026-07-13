import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('id-ID').format(num);
}

export function formatDate(date: string | Date, pattern = 'dd MMMM yyyy'): string {
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(d)) return '-';
    return format(d, pattern, { locale: idLocale });
  } catch {
    return '-';
  }
}

export function formatDateShort(date: string | Date): string {
  return formatDate(date, 'dd/MM/yyyy');
}

export function formatDateTime(date: string | Date): string {
  return formatDate(date, 'dd MMM yyyy, HH:mm');
}

export function formatRelative(date: string | Date): string {
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(d)) return '-';
    return formatDistanceToNow(d, { addSuffix: true, locale: idLocale });
  } catch {
    return '-';
  }
}

export function formatWeight(weight: number | null): string {
  if (weight === null) return '-';
  if (weight >= 1000) return `${(weight / 1000).toFixed(1)} ton`;
  return `${weight} kg`;
}

export function truncate(str: string, maxLength = 100): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength) + '...';
}

export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getImageUrl(url: string | null | undefined, fallback?: string): string {
  if (!url) return fallback || `https://placehold.co/400x300/e2e8f0/94a3b8?text=Tidak+Ada+Foto`;
  if (url.startsWith('http')) return url;
  const uploadPath = (import.meta as { env?: { VITE_UPLOAD_PATH?: string } }).env?.VITE_UPLOAD_PATH || 'http://localhost:3000/uploads';
  return `${uploadPath}/${url}`;
}
