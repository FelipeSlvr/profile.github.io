import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

const SectionModal = ({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) => {
    const { t } = useTranslation();

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[90] bg-background/80 p-2 sm:p-4 lg:p-6" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="crt-open terminal-panel mx-auto flex h-full w-full max-w-[1400px] flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between gap-4 border-b border-border bg-secondary px-4 py-3">
                    <p className="terminal-heading text-lg text-primary">
                        &gt; {title}<span className="cursor-blink">▮</span>
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        className="border border-border bg-card px-3 py-1 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                        [ {t('menu.close')} ]
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-6">
                    <div className="mx-auto w-full max-w-[1100px]">{children}</div>
                </div>
            </div>
        </div>
    );
};

export default SectionModal;
