"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const testimonials = [
  {
    quote:
      "Before NestMate, we were constantly checking old WhatsApp messages to remember who paid what. Now everything is in one place.",
    name: "Aima",
    role: "University Student",
    initial: "A",
  },
  {
    quote:
      "The balance view is the most useful part for us. Nobody has to manually calculate who owes whom anymore.",
    name: "Ali",
    role: "Young Professional",
    initial: "A",
  },
  {
    quote:
      "Our shopping list and chores used to live in separate notes. Having one shared household space makes everything much easier.",
    name: "Sara",
    role: "Flatmate",
    initial: "S",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".testimonial-heading", {
        scrollTrigger: {
          trigger: ".testimonial-heading",
          start: "top 82%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".testimonial-card", {
        scrollTrigger: {
          trigger: ".testimonial-grid",
          start: "top 82%",
        },
        y: 55,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-[#F8FAFC] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="testimonial-heading mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Roommate stories
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-neutral-950 md:text-6xl">
            Shared living feels better when everyone stays in sync.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-neutral-600 md:text-lg">
            NestMate is designed around the everyday problems roommates face
            when expenses, chores, and shopping are managed in different places.
          </p>
        </div>

        <div className="testimonial-grid mt-16 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="testimonial-card flex min-h-[320px] flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/5"
            >
              <div>
                <div className="flex gap-1 text-blue-600">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>

                <p className="mt-6 text-lg leading-8 text-neutral-800">
                  “{testimonial.quote}”
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                  {testimonial.initial}
                </div>

                <div>
                  <p className="font-semibold text-neutral-950">
                    {testimonial.name}
                  </p>

                  <p className="text-sm text-neutral-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}