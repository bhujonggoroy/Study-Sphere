import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { ToastState } from '../lib/install'

interface InstallToastProps {
  toast: ToastState
  onInstall: () => void
  onDismiss: () => void
}

export function InstallToast({ toast, onInstall, onDismiss }: InstallToastProps) {
  useEffect(() => {
    if (!toast) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toast, onDismiss])

  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {toast && (
        <div className="toast">
          <span className="toast-msg">{toast.message}</span>
          {toast.kind === 'prompt' && (
            <div className="toast-actions">
              <button type="button" className="btn primary" onClick={onInstall}>
                Install
              </button>
              <button
                type="button"
                className="icon"
                aria-label="Close install prompt"
                onClick={onDismiss}
              >
                <X size={16} aria-hidden />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
