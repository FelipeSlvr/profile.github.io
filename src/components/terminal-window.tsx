import type { ReactNode } from 'react';

export const TerminalPrompt = ({ command, note }: { command: string; note?: string }) => (
    <p className="menu-enter text-sm text-foreground/70">
        <span className="text-primary">$</span> {command}
        {note && <span className="text-muted-foreground"> — {note}</span>}
    </p>
);

export const TerminalWindow = ({ title, meta, delay, className, children }: {
    title: string;
    meta?: ReactNode;
    delay?: number;
    className?: string;
    children: ReactNode;
}) => (
    <article
        className={"menu-enter terminal-panel overflow-hidden transition-colors hover:border-primary/60" + (className ? ` ${className}` : "")}
        style={delay !== undefined ? { animationDelay: `${delay}ms` } : undefined}
    >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border bg-secondary px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
                <div aria-hidden className="flex shrink-0 gap-1.5">
                    <span className="h-2.5 w-2.5 bg-primary/70" />
                    <span className="h-2.5 w-2.5 bg-accent/70" />
                    <span className="h-2.5 w-2.5 bg-border" />
                </div>
                <h2 className="terminal-heading text-lg font-semibold text-foreground md:text-xl">{title}</h2>
            </div>
            {meta && <span className="whitespace-nowrap text-xs text-accent">{meta}</span>}
        </div>
        <div className="p-5 md:p-6">{children}</div>
    </article>
);
