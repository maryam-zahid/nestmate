"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".cta-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        scale: 0.97,
        duration: 0.9,
        ease: "power3.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-white px-5 py-24 md:px-8 md:py-32">
      <div className="cta-content mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-[#155EEF] px-6 py-16 text-center sm:px-10 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
          Your household, organized
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white md:text-6xl">
          Make living together feel easier.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-blue-100">
          Create your NestMate household and bring expenses, chores, shopping,
          and shared responsibilities into one place.
        </p>

        <Link
          href="/signup"
          className="mt-9 inline-flex h-13 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#155EEF] transition-transform hover:scale-[1.03]"
        >
          Get started with NestMate
        </Link>
      </div>
    </section>
  );
}