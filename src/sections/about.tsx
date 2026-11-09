import { useTranslation } from 'react-i18next'
import ResumeButtons from '../components/resume-buttons';

export const About = () => {
    const { t } = useTranslation();
    const bullets = t('about.bullets', { returnObjects: true }) as string[];

    return (
        <div className="menu-enter" style={{ animationDelay: '350ms' }}>
            <div className="about-card border border-border bg-secondary p-3 sm:p-4">
                <div className="flex flex-col gap-5 border border-border bg-card p-6 md:p-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-xs uppercase tracking-[0.3em] text-accent">{t('navbar.about')}</span>
                        <h1 className="terminal-heading text-4xl font-semibold text-primary md:text-5xl">{t('about.name')}</h1>
                        <h2 className="text-lg font-semibold text-foreground/85 md:text-xl">{t('about.title')}</h2>
                    </div>
                    <p className="text-sm leading-6 text-foreground/80">{t('about.summary')}</p>
                    <ul className="flex flex-col gap-2">
                        {bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm leading-6 text-foreground/90">
                                <span className="mt-[0.1rem] shrink-0 text-primary">▸</span>
                                <span>{b}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t border-border pt-4">
                        <ResumeButtons />
                    </div>
                </div>
            </div>
        </div>
    );
}
