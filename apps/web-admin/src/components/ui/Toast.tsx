import { useToastStore, type ToastItem } from '@/stores/toastStore'
import { CheckCircle2, AlertTriangle, Info, X, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ToastContainer() {
  const toasts = useToastStore((state) => state.toasts)
  const removeToast = useToastStore((state) => state.removeToast)

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md w-full sm:w-96 pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  )
}

interface ToastProps {
  toast: ToastItem
  onClose: () => void
}

function Toast({ toast, onClose }: ToastProps) {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-destructive shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
  }

  const bgStyles = {
    success: 'bg-emerald-50/90 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-800/30 text-emerald-900 dark:text-emerald-300',
    error: 'bg-destructive/10 dark:bg-destructive/10 border-destructive/20 text-destructive',
    warning: 'bg-amber-50/90 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-800/30 text-amber-900 dark:text-amber-300',
    info: 'bg-blue-50/90 dark:bg-blue-950/20 border-blue-200/50 dark:border-blue-800/30 text-blue-900 dark:text-blue-300',
  }

  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-lg pointer-events-auto transition-all duration-300 animate-in fade-in slide-in-from-bottom-5',
        bgStyles[toast.type]
      )}
    >
      {icons[toast.type]}
      <div className="flex-1 text-sm font-medium leading-5">
        {toast.message}
      </div>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors shrink-0 rounded p-0.5"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
