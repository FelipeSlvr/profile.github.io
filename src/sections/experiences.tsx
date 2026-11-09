import { useTranslation } from 'react-i18next';
import { TerminalPrompt, TerminalWindow } from '../components/terminal-window';

type ExperienceItem = {
    role: string;
    company: string;
    dates: string;
    bullets: string[];
};

export const Experiences = () => {
    const { t } = useTranslation();
    const items = t('experiences.items', { returnObjects: true }) as ExperienceItem[];

    return (
        <section className="flex flex-col gap-6">
            <TerminalPrompt command="ls ./experience" note={`${items.length} roles`} />

            {items.map((item, idx) => (
                <TerminalWindow key={idx} title={item.role} meta={item.dates} delay={120 + idx * 110}>
                    <div className="flex flex-col gap-4">
                        <p className="text-sm text-primary/80">@ {item.company}</p>
                        <ul className="flex flex-col gap-2">
                            {item.bullets.map((b, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90">
                                    <span className="mt-0.5 shrink-0 select-none text-primary/70">▸</span>
                                    <span>{b}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </TerminalWindow>
            ))}
        </section>
    );
}
