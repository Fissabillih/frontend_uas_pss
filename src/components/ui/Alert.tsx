import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '@/utils/cn';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

const configs: Record<AlertVariant, { icon: React.ElementType; styles: string }> = {
  success: {
    icon: CheckCircle,
    styles: 'bg-green-50 border-green-200 text-green-800',
  },
  error: {
    icon: XCircle,
    styles: 'bg-red-50 border-red-200 text-red-800',
  },
  warning: {
    icon: AlertTriangle,
    styles: 'bg-amber-50 border-amber-200 text-amber-800',
  },
  info: {
    icon: Info,
    styles: 'bg-blue-50 border-blue-200 text-blue-800',
  },
};

export function Alert({ variant = 'info', title, message, onClose, className }: AlertProps) {
  const { icon: Icon, styles } = configs[variant];

  return (
    <div
      className={cn('flex items-start gap-3 p-4 rounded-lg border', styles, className)}
      role="alert"
    >
      <Icon className="w-5 h-5 mt-0.5 shrink-0" />
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold text-sm mb-0.5">{title}</p>}
        <p className="text-sm">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="shrink-0 p-0.5 rounded hover:opacity-70 transition-opacity"
          aria-label="Tutup"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
