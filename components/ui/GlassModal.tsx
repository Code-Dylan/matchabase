'use client';

interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  danger?: boolean;
}

export function GlassModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  loading = false,
  danger = false,
}: GlassModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 glass-modal flex items-center justify-center z-50 p-4">
      <div className="glass max-w-md w-full" style={{ borderRadius: '20px' }}>
        <div className="glass-content" style={{ padding: '32px' }}>
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
          <p className="text-white/60 mb-6">{message}</p>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-2 rounded-lg border border-white/10 text-white/80 hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              {cancelLabel}
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 ${
                danger
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-matcha-dark text-white hover:bg-matcha'
              }`}
            >
              {loading ? 'Processing...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}