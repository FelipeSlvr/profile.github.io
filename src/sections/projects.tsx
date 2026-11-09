import {
        Carousel,
        CarouselContent,
        CarouselItem,
    } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useTranslation } from 'react-i18next';
import { TerminalPrompt, TerminalWindow } from '../components/terminal-window';

export const Projects = () => {
    const { t } = useTranslation();
    const asset = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${p}`;

    type Project = {
        title: string;
        description: string;
        tags: string[];
        images: { src: string; alt: string }[];
    };

    const allProjects: Project[] = [
        {
            title: "SISTAQ",
            description: t('projects.items.sistaq.description'),
            tags: ["React", "TypeScript", "ERP", "UI/UX"],
            images: [
                { src: asset("projects/1.png"), alt: "SISTAQ ERP modern UI - dashboard view" },
                { src: asset("projects/2.png"), alt: "SISTAQ ERP forms and data entry" },
                { src: asset("projects/3.png"), alt: "SISTAQ ERP tables and filtering" },
            ],
        },
        {
            title: "Cosmonaut Emporium",
            description: t('projects.items.cosmonaut.description'),
            tags: ["React", "E‑commerce", "Webhook", "UI/UX"],
            images: [
                { src: asset("projects/11.png"), alt: "Cosmonaut Emporium home page" },
                { src: asset("projects/22.png"), alt: "Cosmonaut Emporium product listing" },
                { src: asset("projects/33.png"), alt: "Cosmonaut Emporium product detail" },
            ],
        },
        {
            title: t('dashboards.items.kpi.title'),
            description: t('dashboards.items.kpi.description'),
            tags: ["Power BI", "DAX", "Power Query", "Data Analysis"],
            images: [
                { src: asset("bis/1.png"), alt: "KPI Dashboard overview" },
                { src: asset("bis/2.png"), alt: "KPI Dashboard detail" },
            ],
        },
    ];

    return (
        <section className="flex flex-col gap-6">
            <TerminalPrompt command="ls ./case-studies" note={`${allProjects.length} found`} />

            {allProjects.map((p, idx) => (
                <TerminalWindow
                    key={p.title}
                    title={p.title}
                    meta={`0${idx + 1} / 0${allProjects.length}`}
                    delay={120 + idx * 110}
                >
                    <div className="grid gap-5 md:grid-cols-2 md:items-center">
                        <div className={"flex flex-col gap-4" + (idx % 2 ? " md:order-2" : "")}>
                            <div className="flex flex-wrap gap-2">
                                {p.tags.map(tag => (
                                    <span key={tag} className="retro-pill text-xs">{tag}</span>
                                ))}
                            </div>
                            <p className="text-sm leading-7 text-foreground/85">{p.description}</p>
                        </div>
                        <div className={idx % 2 ? "md:order-1" : ""}>
                            <Carousel plugins={[Autoplay({ delay: 2500 })]}>
                                <CarouselContent>
                                    {p.images.map((img, imgIdx) => (
                                        <CarouselItem key={img.src}>
                                            <img
                                                src={img.src}
                                                alt={img.alt}
                                                loading={imgIdx === 0 ? "eager" : "lazy"}
                                                className="aspect-[16/10] w-full border border-border object-cover"
                                            />
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>
                        </div>
                    </div>
                </TerminalWindow>
            ))}
        </section>
    );
}
