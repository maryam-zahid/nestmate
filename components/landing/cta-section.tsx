"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play reverse play reverse",
        },
      });

      timeline
        .from(".cta-panel", {
          y: 35,
          opacity: 0,
          scale: 0.985,
          duration: 0.75,
          ease: "power3.out",
        })
        .from(
          ".cta-content > *",
          {
            y: 20,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
            ease: "power3.out",
          },
          "-=0.35"
        );

      gsap.to(".cta-wave-one", {
        x: 22,
        y: -10,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".cta-wave-two", {
        x: -18,
        y: 12,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="
        bg-white
        px-5
        py-20
        md:px-6
        md:py-24
      "
    >
      <div
        className="
          cta-panel
          relative
          mx-auto
          max-w-[1180px]
          overflow-hidden
          rounded-[28px]
         bg-[var(--brand)]
          px-6
          py-14
          shadow-[0_24px_70px_rgba(74,32,164,0.18)]
          sm:px-10
          md:px-14
          md:py-16
          lg:px-16
        "
      >
        {/* Decorative flowing line */}
        <svg
          aria-hidden="true"
          className="
            cta-wave-one
            pointer-events-none
            absolute
            -right-[40px]
            -top-[80px]
            h-[260px]
            w-[540px]
            opacity-70
          "
          viewBox="0 0 540 260"
          fill="none"
        >
          <path
            d="
              M 20 40
              C 130 160, 235 15, 340 105
              C 395 152, 425 210, 515 155
            "
            stroke="#7C3CFF"
            strokeWidth="32"
            strokeLinecap="round"
          />
        </svg>

        <svg
          aria-hidden="true"
          className="
            cta-wave-two
            pointer-events-none
            absolute
            -bottom-[120px]
            right-[100px]
            h-[260px]
            w-[440px]
            opacity-45
          "
          viewBox="0 0 440 260"
          fill="none"
        >
          <path
            d="
              M 10 180
              C 110 70, 210 225, 300 115
              C 345 60, 380 85, 425 40
            "
            stroke="#8A54FF"
            strokeWidth="26"
            strokeLinecap="round"
          />
        </svg>

        {/* Content */}
        <div
          className="
            cta-content
            relative
            z-10
            flex
            flex-col
            gap-8
            lg:flex-row
            lg:items-center
            lg:justify-between
          "
        >
          <div className="max-w-[690px]">
            <p
              className="
                text-[12px]
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#CFC2FF]
              "
            >
              Ready for a calmer household?
            </p>

            <h2
              className="
                mt-4
                text-[34px]
                font-bold
                leading-[1.08]
                tracking-[-0.045em]
                text-white
                sm:text-[40px]
                lg:text-[48px]
              "
            >
              Bring your shared home into one organized place.
            </h2>

            <p
              className="
                mt-4
                max-w-[610px]
                text-[15px]
                leading-[1.75]
                text-[#E2DAFF]
              "
            >
              Track expenses, manage chores, keep shopping organized, and help
              everyone stay on the same page.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/signup"
              className="
                group
                inline-flex
                h-12
                items-center
                justify-center
                gap-3
                rounded-[11px]
                bg-white
                px-6
                text-[14px]
                font-semibold
                text-[#5B3DF5]
                shadow-[0_10px_30px_rgba(0,0,0,0.12)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_16px_36px_rgba(0,0,0,0.16)]
              "
            >
              Create your Nest

              <ArrowRight
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}