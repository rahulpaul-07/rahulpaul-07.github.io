import { StatusBar } from "@/components/status-bar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Approach } from "@/components/approach";
import { TerminalDrawer } from "@/components/terminal-drawer";
import { ResumeRequest } from "@/components/resume-request";
import { Work } from "@/components/work";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";
import { Interests } from "@/components/interests";
import { SiteDock } from "@/components/site-dock";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { MatrixRain } from "@/components/matrix-rain";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <a
        href="#about"
        className="sr-only z-[70] bg-phosphor px-3 py-2 font-mono text-void focus:not-sr-only focus:fixed focus:left-3 focus:top-16"
      >
        Skip to content
      </a>
      <StatusBar />
      <ScrollProgress className="top-14 z-50 h-px bg-none bg-phosphor" />

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <About />
        <Approach />
        <Work />
        <Projects />
        <Skills />
        <Interests />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5 pb-28 pt-8 font-mono text-[0.72rem] text-muted sm:px-8">
          <p>
            Rahul Paul · Bengaluru, India
            <br />
            <span className="text-muted/70">Built with Next.js, deployed to GitHub Pages.</span>
          </p>
          <p className="self-end">
            Keys: <span className="text-phosphor">/</span> terminal, <span className="text-phosphor">0–6</span> sections, <span className="text-phosphor">Ctrl K</span> commands
          </p>
        </div>
      </footer>

      <SiteDock />
      <CommandPalette />
      <TerminalDrawer />
      <ResumeRequest />
      <MatrixRain />
    </div>
  );
}
