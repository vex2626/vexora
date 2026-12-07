"use client";

import FadeContent from "./FadeContent";

const features = [
  { icon: "✦", title: "Launch with clarity", text: "From first sketch to live product, we turn your goals into a focused plan and a polished digital experience." },
  { icon: "⌘", title: "Built around your work", text: "Websites, custom systems, and applications shaped to fit the way your team and customers actually work." },
  { icon: "↗", title: "Ready for what’s next", text: "Reliable foundations and thoughtful engineering help your product grow without losing its momentum." },
];

export default function BuildFeatures() {
  return (
    <section className="relative z-10 px-6 py-24 text-slate-100 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <FadeContent effect="focus" blur={5} duration={1.1} threshold={0.1} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Made for momentum</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Good ideas deserve great software.</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400">Vexora brings design, engineering, and practical thinking together to help your next idea make a real impact.</p>
        </FadeContent>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {features.map((feature, index) => (
            <FadeContent key={feature.title} effect="focus" blur={4} duration={0.9} delay={index * 0.12} threshold={0.12} className="group rounded-2xl border border-white/10 bg-slate-900/55 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.2)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-900/80">
              <span className="grid size-11 place-items-center rounded-xl border border-cyan-300/20 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-xl text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.1)]">{feature.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
