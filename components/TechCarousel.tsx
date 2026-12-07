"use client";

import Image from "next/image";
import FadeContent from "./FadeContent";

const stories = [
  {
    src: "/wallpaper-3.jpg",
    alt: "Blue digital energy with streams of code",
    title: "Ideas into motion",
    description:
      "We turn ambitious ideas into clear digital experiences, combining thoughtful design with engineering built to move businesses forward.",
  },
  {
    src: "/wallpaper.jpg",
    alt: "A glowing blue globe surrounded by a connected network",
    title: "A connected world",
    description:
      "Every strong product starts with understanding people. We connect technology, teams, and customer needs into one seamless experience.",
  },
  {
    src: "/wallpaper-2.jpg",
    alt: "A bright blue network of connected nodes",
    title: "Networks without limits",
    description:
      "From the first conversation to launch day, we build reliable systems that help good ideas reach further and scale with confidence.",
  },
];

export default function TechCarousel() {
  return (
    <section className="relative z-10 px-6 py-24 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <FadeContent effect="focus" blur={4} duration={1.2} threshold={0.1}>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Digital possibilities
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            Technology in motion.
          </h2>
        </FadeContent>

        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28">
          {stories.map((story, index) => {
            const imageFirst = index % 2 === 0;

            return (
              <FadeContent
                key={story.src}
                effect="focus"
                blur={4}
                duration={1.2}
                threshold={0.1}
                scrub={0.35}
                exit
                className={`grid items-center gap-8 sm:grid-cols-2 sm:gap-12 ${
                  imageFirst ? "" : ""
                }`}
              >
                <div className={imageFirst ? "sm:order-1" : "sm:order-2"}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#080b10]">
                    <Image
                      src={story.src}
                      alt={story.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={imageFirst ? "sm:order-2" : "sm:order-1"}>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                    0{index + 1} / 0{stories.length}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {story.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-white/60">
                    {story.description}
                  </p>
                </div>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
