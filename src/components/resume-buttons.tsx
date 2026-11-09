import { useState } from 'react';
import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';

type Lang = 'EN' | 'PT' | 'ES';

const RESUMES: Record<Lang, { load: () => Promise<{ default: ComponentType }>; file: string }> = {
    EN: { load: () => import('./ResumePDF'), file: 'Felipe_Silveira_Resume_EN.pdf' },
    PT: { load: () => import('./ResumePDF_PT'), file: 'Felipe_Silveira_Curriculo_PT.pdf' },
    ES: { load: () => import('./ResumePDF_ES'), file: 'Felipe_Silveira_Curriculum_ES.pdf' },
};

const ResumeButtons = () => {
    const { t } = useTranslation();
    const [busy, setBusy] = useState<Lang | null>(null);

    const download = async (lang: Lang) => {
        if (busy) return;
        setBusy(lang);
        try {
            const [{ pdf }, mod] = await Promise.all([
                import('@react-pdf/renderer'),
                RESUMES[lang].load(),
            ]);
            const Doc = mod.default;
            const blob = await pdf(<Doc />).toBlob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = RESUMES[lang].file;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } finally {
            setBusy(null);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">{t('menu.resume')}</span>
            {(Object.keys(RESUMES) as Lang[]).map((lang) => (
                <button
                    key={lang}
                    type="button"
                    onClick={() => download(lang)}
                    disabled={busy !== null}
                    className="border border-primary bg-transparent px-3 py-1 text-sm text-primary transition-colors hover:bg-primary hover:text-background disabled:opacity-50"
                >
                    {busy === lang ? '...' : `[${lang}]`}
                </button>
            ))}
        </div>
    );
};

export default ResumeButtons;
