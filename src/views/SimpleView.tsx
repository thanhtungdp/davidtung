import { Bot, Code, Download, Server, ShieldCheck } from "lucide-react";
import { getDictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";
import { simplePage, simpleRepo } from "@/content/simple";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Swoosh } from "@/components/motion/Swoosh";
import { Tilt } from "@/components/motion/Tilt";
import { OrgChartArt } from "@/components/mockups/OrgChartArt";
import { FloatingBots, type FloatingBot } from "@/components/simple/FloatingBots";
import { UseCases } from "@/components/simple/UseCases";
import { CtaBand } from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { CopyBlock } from "@/components/ui/CopyBlock";
import { PromptPicker } from "@/components/ui/PromptPicker";

const pillarIcons = [Bot, ShieldCheck, Server];
const pillarTints = ["bg-tint-orange", "bg-tint-lilac", "bg-tint-mint"];
const heroBots: FloatingBot[] = [
  { color: "orange", shape: "square", mood: "working", size: 64, at: "right-[3%] top-28 sm:top-32 lg:right-[46%] lg:top-36", speed: 6, rotate: -6 },
  { color: "teal", shape: "round", mood: "done", size: 52, at: "hidden sm:block right-[4%] bottom-10", speed: 8, rotate: 8 },
  { color: "violet", shape: "hex", mood: "ask", size: 46, at: "hidden lg:block left-[2%] bottom-16", speed: 7, rotate: 6 },
  { color: "pink", shape: "round", mood: "typing", size: 42, at: "hidden lg:block right-[2%] top-28", speed: 5.5, rotate: -10 },
];
const caseBots: FloatingBot[] = [
  { color: "blue", shape: "square", mood: "idle", size: 48, at: "hidden md:block right-[4%] top-4", speed: 7, rotate: 8 },
  { color: "green", shape: "round", mood: "typing", size: 40, at: "hidden lg:block right-[18%] top-16", speed: 6, rotate: -8 },
];
const installBots: FloatingBot[] = [
  { color: "orange", shape: "round", mood: "working", size: 56, at: "hidden md:block right-[4%] top-0", speed: 6.5, rotate: -6 },
  { color: "violet", shape: "hex", mood: "idle", size: 40, at: "hidden lg:block right-[16%] top-14", speed: 8, rotate: 10 },
];
const shotTints = ["bg-tint-orange", "bg-tint-sky", "bg-tint-lilac", "bg-tint-mint", "bg-tint-butter", "bg-tint-rose"];

/** Simple product page: what it is, what it looks like, and a copy-paste install for an AI agent. */
export function SimpleView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const s = simplePage[locale];
  const booking = localePath(locale, "/booking/");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-14 pt-24 sm:pt-36 lg:pt-40">
        <div className="grain absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,#000_15%,transparent_65%)]" aria-hidden="true" />
        <FloatingBots bots={heroBots} className="z-10" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-tint-mint px-3 py-1 text-sm font-bold">
                <img src="/simple/icon.svg" alt="" className="size-5" />
                {s.badge}
              </span>
            </Reveal>
            <h1 className="display mt-5 text-[2.1rem] sm:text-5xl xl:text-6xl">
              <SplitWords text={s.titleA} />{" "}
              <span className="relative inline-block">
                <SplitWords text={s.titleHighlight} className="slant pr-[0.08em]" delay={0.15} />
                <Swoosh variant="underline" className="absolute -bottom-[0.08em] left-0 h-[0.22em] w-full" delay={0.6} />
              </span>{" "}
              <SplitWords text={s.titleB} delay={0.3} />
            </h1>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{s.lede}</p>
            </Reveal>
            <Reveal delay={0.5} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="#install">{s.install}</ButtonLink>
              <ButtonLink href={booking} variant="ghost" arrow={false} className="!border-transparent bg-tint-lilac">
                {s.book}
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.3} y={40}>
            <div className="rounded-[1.75rem] bg-tint-mint p-3 sm:p-6">
              <Tilt max={4}>
                <img
                  src={`/simple/hero-${locale}.webp`}
                  alt={s.heroAlt}
                  width={1600}
                  height={1000}
                  className="w-full rounded-[1.25rem] shadow-2xl"
                />
              </Tilt>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 40-second intro, autoplays muted */}
      <section className="container-x pb-16">
        <Reveal>
          <h2 className="display text-[1.85rem] sm:text-4xl">{s.videoTitle}</h2>
          <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-line bg-neutral-950 shadow-2xl">
            <video
              className="aspect-video w-full"
              src={`/simple/intro-${locale}.mp4`}
              poster={`/simple/intro-${locale}.webp`}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </Reveal>
      </section>

      {/* Pillars */}
      <section className="container-x pb-16">
        <Stagger className="grid gap-4 md:grid-cols-3">
          {s.pillars.map((p, i) => {
            const Icon = pillarIcons[i];
            return (
              <StaggerItem key={p.title} className="flex gap-4 rounded-[1.5rem] border border-line bg-elev p-6">
                <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${pillarTints[i]}`}>
                  <Icon className="size-5 text-brand" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight">{p.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* Tools it replaces */}
      <section className="py-12 sm:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <h2 className="display text-[1.85rem] sm:text-5xl">{s.replaceTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">{s.replaceBody}</p>
          </Reveal>
        </div>
        <Marquee className="mt-8 sm:mt-12" duration={30}>
          {s.replaced.map((x) => (
            <span key={x} className="mx-2 rounded-2xl border border-line bg-elev px-6 py-4 text-lg font-bold text-subtle line-through decoration-brand/60">
              {x}
            </span>
          ))}
        </Marquee>
        <div className="mt-6 flex justify-center" aria-hidden="true">
          <span className="relative grid size-16 place-items-center rounded-2xl bg-invert shadow-xl">
            <span className="absolute inset-0 animate-ping rounded-2xl bg-brand/20" style={{ animationDuration: "2.4s" }} />
            <img src="/simple/icon.svg" alt="" className="relative size-10" />
          </span>
        </div>
      </section>

      {/* Screenshots */}
      <section className="px-2 sm:px-4">
        <div className="mx-auto max-w-[90rem] rounded-[2.5rem] bg-sunken/70 py-14 sm:py-20">
          <div className="container-x">
            <Reveal>
              <h2 className="display max-w-3xl text-[1.85rem] sm:text-5xl">{s.shotsTitle}</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{s.shotsLede}</p>
            </Reveal>
            <Stagger className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
              {s.shots.map((shot, i) => (
                <StaggerItem key={shot.src} className="overflow-hidden rounded-[1.5rem] border border-line bg-elev">
                  <div className={`p-3 ${shotTints[i % shotTints.length]}`}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover object-top" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-extrabold tracking-tight">{shot.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{shot.body}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Use cases by industry */}
      <section className="container-x relative pt-12 sm:pt-24">
        <FloatingBots bots={caseBots} />
        <Reveal>
          <h2 className="display max-w-3xl text-[1.85rem] sm:text-5xl">{s.useCases.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{s.useCases.lede}</p>
        </Reveal>
        <UseCases t={s.useCases} />
      </section>

      {/* Team chart */}
      <section className="container-x py-12 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <h2 className="display text-[1.85rem] sm:text-5xl">{s.orgTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">{s.orgBody}</p>
          </Reveal>
        </div>
        <div className="mt-8 sm:mt-12">
          <OrgChartArt t={s.org} />
        </div>
      </section>

      {/* Themes */}
      <section className="container-x grid items-center gap-10 pb-12 sm:pb-24 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="display text-[1.85rem] sm:text-5xl">{s.themesTitle}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{s.themesBody}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <img src={`/simple/themes-${locale}.webp`} alt={s.themesAlt} loading="lazy" decoding="async" className="w-full rounded-[1.5rem] border border-line" />
        </Reveal>
      </section>

      {/* Guides to download */}
      <section className="container-x pb-12 sm:pb-24">
        <Reveal>
          <h2 className="display max-w-3xl text-[1.85rem] sm:text-5xl">{s.docsTitle}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{s.docsLede}</p>
        </Reveal>
        <Stagger className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-2">
          {s.docs.map((d) => (
            <StaggerItem key={d.href}>
              <a href={d.href} download className="group flex h-full gap-5 rounded-[1.5rem] border border-line bg-elev p-4 transition-colors hover:border-fg/30 sm:p-5">
                <img src={d.cover} alt="" loading="lazy" decoding="async" className="w-28 shrink-0 rounded-xl border border-line shadow-md sm:w-36" />
                <div className="flex flex-col">
                  <p className="text-xs font-semibold text-subtle">{d.meta}</p>
                  <h3 className="mt-1 text-lg font-extrabold tracking-tight sm:text-xl">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-brand">
                    <Download className="size-4" aria-hidden="true" />
                    {s.download}
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Install */}
      <section id="install" className="relative scroll-mt-24 container-x pb-12">
        <FloatingBots bots={installBots} />
        <Reveal>
          <h2 className="display max-w-3xl text-[1.85rem] sm:text-5xl">{s.installTitle}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{s.installLede}</p>
        </Reveal>

        <Stagger className="mt-8 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {s.needs.map((n) => (
            <StaggerItem key={n.label} className="bg-elev p-6">
              <p className="text-sm font-bold text-brand">{n.label}</p>
              <p className="mt-2 font-semibold">{n.value}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{s.agentTitle}</h3>
            <p className="mt-2 text-muted">{s.agentBody}</p>
            <div className="mt-5">
              <PromptPicker options={s.agentOptions} copyLabel={s.copy} copiedLabel={s.copied} />
            </div>
            <p className="mt-4 text-sm text-subtle">{s.agentNote}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{s.manualTitle}</h3>
            <p className="mt-2 text-muted">{s.manualBody}</p>
            <div className="mt-5">
              <CopyBlock text={s.manualCommands} label="Terminal" copyLabel={s.copy} copiedLabel={s.copied} />
            </div>
            <p className="mt-4 text-sm text-subtle">{s.manualNote}</p>
            <a href={simpleRepo} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              <Code className="size-4" aria-hidden="true" />
              {s.repo}
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBand t={t.cta} primaryHref={booking} secondaryHref={localePath(locale, "/playbooks/")} />
    </>
  );
}
