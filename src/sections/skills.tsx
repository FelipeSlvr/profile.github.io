import { TerminalPrompt, TerminalWindow } from '../components/terminal-window';

const categories = [
    {
        label: "Frontend & Mobile",
        items: ["React", "React Native", "TypeScript", "HTML / CSS", "Tailwind CSS"],
    },
    {
        label: "Backend & Data",
        items: ["Node.js", "Express", "SQL", "Power BI", "Google Cloud APIs"],
    },
    {
        label: "Tools & Practices",
        items: ["Git", "REST APIs", "Render", "n8n", "Agile / Scrum", "English C1", "Spanish B1"],
    },
];

export const Skills = () => {
    return (
        <section className="flex flex-col gap-6">
            <TerminalPrompt command="ls ./skills" note={`${categories.length} categories`} />

            <div className="grid items-start gap-6 md:grid-cols-3">
                {categories.map((cat, idx) => (
                    <TerminalWindow key={cat.label} title={cat.label} meta={`[${cat.items.length}]`} delay={120 + idx * 110}>
                        <div className="flex flex-wrap gap-2">
                            {cat.items.map(item => (
                                <span key={item} className="retro-pill whitespace-nowrap">{item}</span>
                            ))}
                        </div>
                    </TerminalWindow>
                ))}
            </div>
        </section>
    );
}
