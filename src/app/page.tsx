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
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { CommandPalette } from "@/components/command-palette";
import { MatrixRain } from "@/components/matrix-rain";

export default function Home() {
  return (
    <div className="grain relative overflow-x-clip">
      <a
        href="#about"
        className="sr-only z-[70] bg-phosphor px-3 py-2 font-mono text-void focus:not-sr-only focus:fixed focus:left-3 focus:top-20"
      >
        Skip to content
      </a>
      <StatusBar />
      <ScrollProgress className="top-0 z-[55] h-0.5 bg-none bg-phosphor" />

      <main className="relative z-10 mx-auto max-w-[78rem] px-5 sm:px-8">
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
        <div className="mx-auto flex max-w-[78rem] flex-wrap items-end justify-between gap-6 px-5 pb-10 pt-8 sm:px-8">
          <p className="display text-[2rem] leading-none">
            Rahul <em>Paul</em>
          </p>
          <p className="slate text-right text-muted">
            Keys: <span className="text-phosphor">/</span> shell · <span className="text-phosphor">1–7</span> sections ·{" "}
            <span className="text-phosphor">ctrl k</span> commands
            <br />
            Built with Next.js · deployed to GitHub Pages
          </p>
        </div>
      </footer>

      <CommandPalette />
      <TerminalDrawer />
      <ResumeRequest />
      <MatrixRain />
    </div>
  );
}
