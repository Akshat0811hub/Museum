import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-4xl',
  children,
}: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            className="absolute inset-0 bg-[#49343D]/45 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`max-h-modal-safe relative z-10 flex w-full flex-col overflow-hidden rounded-[24px] border border-[#D6B887]/45 bg-[#FFFAF7] shadow-[0_28px_80px_-20px_rgba(73,52,61,0.38)] sm:rounded-[28px] ${maxWidthClass}`}
          >
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#D6B887]/25 bg-gradient-to-r from-[#FFFAF7] via-[#FFF1E3]/60 to-[#FBE4EC]/45 px-4 py-3.5 sm:px-7 sm:py-4">
              <div className="min-w-0">
                <h2 className="truncate font-editorial text-xl font-semibold text-[#49343D] sm:text-3xl">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-0.5 truncate text-xs text-[#793D58]/80 sm:text-sm">
                    {subtitle}
                  </p>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D6B887]/45 bg-[#FFFAF7] text-[#49343D] transition hover:border-[#C97D98] hover:bg-[#FBE4EC]/60 hover:text-[#793D58]"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="overscroll-contain overflow-y-auto px-4 py-4 sm:px-7 sm:py-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
