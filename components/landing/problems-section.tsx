"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const problems = [
  "Who paid the electricity bill?",
  "How much does everyone owe?",
  "Whose turn is it to clean?",
  "Who bought the groceries?",
];

export default function ProblemsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".problem-heading", {
        scrollTrigger: {
          trigger: ".problem-heading",
          start: "top 82%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".problem-card", {
        scrollTrigger: {
          trigger: ".problem-grid",
          start: "top 82%",
        },
        y: 45,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="bg-[#F8FAFC] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="problem-heading max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            One shared home
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-neutral-950 md:text-6xl">
            Shared living should not feel like project management.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 md:text-lg">
            NestMate brings the everyday responsibilities of living together
            into one calm, understandable space.
          </p>
        </div>

        <div className="problem-grid mt-14 grid gap-4 sm:grid-cols-2">
          {problems.map((problem, index) => (
            <article
              key={problem}
              className="problem-card group rounded-3xl border border-neutral-200 bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="text-sm font-medium text-blue-600">
                0{index + 1}
              </span>

              <p className="mt-8 max-w-md text-xl font-medium leading-8 text-neutral-900 md:text-2xl">
                {problem}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}