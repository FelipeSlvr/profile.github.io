import { useTranslation } from 'react-i18next';

export type SectionKey = 'experience' | 'skills' | 'education' | 'projects' | 'contact';

const ITEMS: { key: SectionKey; labelKey: string }[] = [
    { key: 'experience', labelKey: 'sections.experiences' },
    { key: 'skills', labelKey: 'sections.skills' },
    { key: 'education', labelKey: 'sections.education' },
    { key: 'projects', labelKey: 'sections.caseStudies' },
    { key: 'contact', labelKey: 'sections.contact' },
];

const Menu = ({ onSelect }: { onSelect: (key: SectionKey) => void }) => {
    const { t } = useTranslation();

    return (
        <nav aria-label="Sections" className="flex w-full flex-col gap-4 lg:-rotate-1">
            <p className="menu-enter text-xs uppercase tracking-[0.3em] text-accent">
                {'// '}{t('menu.hint')}
            </p>
            <ul className="flex flex-col gap-3">
                {ITEMS.map((item, i) => (
                    <li key={item.key} className="menu-enter" style={{ animationDelay: `${120 + i * 90}ms` }}>
                        <button type="button" className="menu-item" onClick={() => onSelect(item.key)}>
                            <span className="menu-item-index text-xs text-accent">0{i + 1}</span>
                            <span className="menu-item-label terminal-heading text-xl font-semibold text-foreground md:text-2xl">
                                {t(item.labelKey)}
                            </span>
                            <span aria-hidden className="menu-item-arrow ml-auto text-lg text-background">▮</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Menu;
