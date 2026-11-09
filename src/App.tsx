import { useState } from "react";
import type { ComponentType } from "react";
import { useTranslation } from "react-i18next";
import Footer from "./components/footer";
import Menu, { type SectionKey } from "./components/menu";
import SectionModal from "./components/section-modal";
import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Education } from "./sections/education";
import { Experiences } from "./sections/experiences";
import { Projects } from "./sections/projects";
import { Skills } from "./sections/skills";

const SECTIONS: Record<SectionKey, { titleKey: string; Component: ComponentType }> = {
  experience: { titleKey: 'sections.experiences', Component: Experiences },
  skills: { titleKey: 'sections.skills', Component: Skills },
  education: { titleKey: 'sections.education', Component: Education },
  projects: { titleKey: 'sections.caseStudies', Component: Projects },
  contact: { titleKey: 'sections.contact', Component: Contact },
};

function App() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<SectionKey | null>(null);
  const active = open ? SECTIONS[open] : null;

  return (
    <div className="terminal-root flex min-h-svh flex-col gap-6 px-4 py-4 sm:px-6 lg:px-10">
      <header className="text-sm text-foreground/70">
        <p>
          <span className="text-primary">felipe@portfolio</span>:~$ menu
          <span className="cursor-blink text-primary">▮</span>
        </p>
      </header>

      <main className="flex flex-1 items-center justify-center py-6">
        <div className="grid w-full max-w-[1200px] items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Menu onSelect={setOpen} />
          <About />
        </div>
      </main>

      <Footer />

      {active && (
        <SectionModal title={t(active.titleKey)} onClose={() => setOpen(null)}>
          <active.Component />
        </SectionModal>
      )}
    </div>
  )
}

export default App;
