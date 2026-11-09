import { useTranslation } from 'react-i18next';
import { TerminalPrompt, TerminalWindow } from '../components/terminal-window';

export const Education = () => {
    const { t } = useTranslation();

    const dsDates = t('education.dsDates').replace(/\s*-\s*/g, " – ");
    const itDates = t('education.itDates').replace(/\s*-\s*/g, " – ");

    const entries = [
        {
            degree: t('education.dsDegree'),
            university: t('education.dsUniversity'),
            dates: dsDates,
        },
        {
            degree: t('education.itDegree'),
            university: t('education.itUniversity'),
            dates: itDates,
        },
    ];

    return (
        <section className="flex flex-col gap-6">
            <TerminalPrompt command="ls ./education" note={`${entries.length} degrees`} />

            <div className="grid items-start gap-6 md:grid-cols-2">
                {entries.map((entry, idx) => (
                    <TerminalWindow key={entry.degree} title={entry.degree} meta={entry.dates} delay={120 + idx * 110}>
                        <p className="text-sm text-muted-foreground">{entry.university}</p>
                    </TerminalWindow>
                ))}
            </div>
        </section>
    );
}
