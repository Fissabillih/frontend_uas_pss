import { AxiosError } from 'axios';
import type { ApiResponse } from '@/types';

export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiResponse | undefined;
    if (data?.message) return data.message;
    if (data?.errors && data.errors.length > 0) {
      return data.errors.map((e) => e.message).join(', ');
    }
    if (error.message === 'Network Error') return 'Koneksi gagal. Periksa jaringan Anda.';
    if (error.code === 'ECONNABORTED') return 'Permintaan timeout. Coba lagi.';
  }
  if (error instanceof Error) return error.message;
  return 'Terjadi kesalahan yang tidak diketahui';
}
