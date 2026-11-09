import { Github, Linkedin } from 'react-bootstrap-icons';
import Email from '../components/actions/email';
import { useTranslation } from 'react-i18next';
import { TerminalPrompt, TerminalWindow } from '../components/terminal-window';

export const Contact = () => {
    const { t } = useTranslation();

    return (
        <section className="flex flex-col gap-6">
            <TerminalPrompt command="cat ./contact" note="3 channels" />

            <TerminalWindow
                title={t('sections.contact')}
                meta={<span className="text-[hsl(120,100%,67%)]">● online</span>}
                delay={120}
            >
                <div className="grid gap-4 md:grid-cols-3">
                    <a
                        href="mailto:felipeslvr@icloud.com"
                        className="flex items-center gap-3 border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                        <Email asIcon />
                        <span className="text-sm">felipeslvr@icloud.com</span>
                    </a>
                    <a
                        href="https://br.linkedin.com/in/felipe-silveira-b9526b1b9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                        <Linkedin size={24} className="shrink-0" />
                        <span className="text-sm">linkedin.com/in/felipe-silveira</span>
                    </a>
                    <a
                        href="https://github.com/FelipeSlvr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                        <Github size={24} className="shrink-0" />
                        <span className="text-sm">github.com/FelipeSlvr</span>
                    </a>
                </div>
            </TerminalWindow>
        </section>
    );
}
