import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { PaginationMeta } from '@/types';

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ meta, onPageChange, className }: PaginationProps) {
  const { page, totalPages, hasNextPage, hasPrevPage, total, limit } = meta;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const pages = getPageNumbers(page, totalPages);

  if (totalPages <= 1) return null;

  return (
    <div className={cn('flex flex-col sm:flex-row items-center justify-between gap-4', className)}>
      <p className="text-sm text-slate-500">
        Menampilkan <span className="font-medium text-slate-700">{from}–{to}</span> dari{' '}
        <span className="font-medium text-slate-700">{total}</span> data
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrevPage}
          className={cn(
            'p-2 rounded-lg border transition-colors text-sm',
            hasPrevPage
              ? 'border-slate-300 text-slate-600 hover:bg-slate-50'
              : 'border-slate-200 text-slate-300 cursor-not-allowed',
          )}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-3 py-2 text-slate-400 text-sm">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(Number(p))}
              className={cn(
                'min-w-[36px] h-9 px-3 rounded-lg border text-sm font-medium transition-colors',
                Number(p) === page
                  ? 'bg-primary-600 border-primary-600 text-white'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-50',
              )}
            >
              {p}
            </button>
          ),
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNextPage}
          className={cn(
            'p-2 rounded-lg border transition-colors text-sm',
            hasNextPage
              ? 'border-slate-300 text-slate-600 hover:bg-slate-50'
              : 'border-slate-200 text-slate-300 cursor-not-allowed',
          )}
          aria-label="Halaman berikutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | '...')[] = [1];

  if (current > 3) pages.push('...');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('...');
  pages.push(total);

  return pages;
}
