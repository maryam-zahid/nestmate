"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const features = [
  {
    number: "01",
    title: "Expenses that make sense",
    description:
      "Track who paid, choose who shares the expense, and split it equally, exactly, by percentage, or by shares.",
  },
  {
    number: "02",
    title: "Know who owes whom",
    description:
      "NestMate calculates household balances automatically so everyone knows what they owe and what they are owed.",
  },
  {
    number: "03",
    title: "Chores without reminders",
    description:
      "Create, assign, repeat, rotate, and complete household responsibilities with a clear history.",
  },
  {
    number: "04",
    title: "One shared shopping list",
    description:
      "Add what the house needs, see changes instantly, and know when another roommate has purchased it.",
  },
  {
    number: "05",
    title: "Real-time household updates",
    description:
      "Important changes appear immediately so roommates stay synchronized without another WhatsApp thread.",
  },
  {
    number: "06",
    title: "A history everyone can understand",
    description:
      "See important household activity in one chronological feed instead of searching through old messages.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".features-copy", {
        scrollTrigger: {
          trigger: ".features-copy",
          start: "top 80%",
        },
        y: 55,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      });

      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 82%",
        },
        y: 55,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="features"
      className="bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="features-copy mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Everything your home needs
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-neutral-950 md:text-6xl">
            Less chasing. More clarity.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-600 md:text-lg">
            Everyday shared-living tasks become visible, understandable, and
            easier for everyone to manage.
          </p>
        </div>

        <div className="features-grid mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="feature-card group min-h-[270px] rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-sm font-semibold text-blue-600">
                {feature.number}
              </div>

              <h3 className="mt-8 text-xl font-semibold tracking-tight text-neutral-950">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-neutral-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}