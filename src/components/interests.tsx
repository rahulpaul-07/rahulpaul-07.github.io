import { interests } from "@/data/portfolio";
import { Section } from "./section";
import { MusicPlayer } from "./music-player";
import { Reveal } from "./reveal";

export function Interests() {
  return (
    <Section id="interests" label="Off the clock" title="Beyond work." italic="Still curious.">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <ul className="border-t border-line">
          {interests.map((group, i) => (
            <Reveal as="li" key={group.id} delay={i * 0.06} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[4rem_10rem_1fr] sm:items-baseline">
              <span className="font-mono text-[0.78rem] text-phosphor">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-[1.9rem]">{group.title}</h3>
              <p className="text-ink">{group.items.join(" · ")}</p>
            </Reveal>
          ))}
        </ul>
        <MusicPlayer />
      </div>
    </Section>
  );
}
