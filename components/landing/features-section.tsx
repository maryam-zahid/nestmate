"use client";

import { useRef } from "react";

import {
  Bell,
  ClipboardCheck,
  History,
  ReceiptText,
  Scale,
  ShoppingCart,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import FeatureCard from "@/components/ui/feature-card";
import SectionHeading from "@/components/ui/section-heading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const features = [
  {
    icon: ReceiptText,
    title: "Shared Expenses",
    description:
      "Add expenses, record who paid, and split costs clearly between the household members involved.",
  },
  {
    icon: Scale,
    title: "Balances & Settlements",
    description:
      "See who owes whom and record settlements when roommates pay each other back.",
  },
  {
    icon: ClipboardCheck,
    title: "Household Chores",
    description:
      "Assign responsibilities, set due dates, and organize recurring household chores.",
  },
  {
    icon: ShoppingCart,
    title: "Shared Shopping",
    description:
      "Keep one shared shopping list where members can add items and mark purchases.",
  },
  {
    icon: Bell,
    title: "Real-time Updates",
    description:
      "Keep everyone synchronized when expenses, chores, settlements, or shopping items change.",
  },
  {
    icon: History,
    title: "Activity History",
    description:
      "See important household activity so everyone knows what changed and who updated it.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".feature-card");

      /*
       * Main section entrance timeline
       */
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      timeline
        .from(".features-heading", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          cards,
          {
            y: 24,
            opacity: 0,
            scale: 0.985,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.3"
        );

      /*
       * Card micro-interactions
       *
       * GSAP is used here instead of putting
       * unnecessary scroll animation everywhere.
       */
      cards.forEach((card) => {
        const icon = card.querySelector(".feature-icon");
        const arrow = card.querySelector(".feature-arrow");

        const hoverTimeline = gsap.timeline({
          paused: true,
        });

        hoverTimeline
          .to(
            card,
            {
              y: -5,
              duration: 0.24,
              ease: "power2.out",
            },
            0
          )
          .to(
            icon,
            {
              scale: 1.08,
              rotation: -3,
              duration: 0.24,
              ease: "power2.out",
            },
            0
          )
          .to(
            arrow,
            {
              x: 3,
              y: -3,
              color: "#5B3DF5",
              duration: 0.24,
              ease: "power2.out",
            },
            0
          );

        const enter = () => hoverTimeline.play();
        const leave = () => hoverTimeline.reverse();

        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);

        return () => {
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
        };
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="features"
      className="
        overflow-hidden
        bg-white
        py-20
        md:py-22
        lg:py-24
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1120px]
          px-5
          md:px-6
        "
      >
        {/* Heading */}
        <div className="features-heading">
          <SectionHeading
            eyebrow="Everything In One Place"
            title="One home. One shared system."
            description="From splitting expenses to keeping chores and shopping organized, NestMate gives everyone a clear view of what is happening at home."
            maxWidth="720px"
          />
        </div>

        {/* Features */}
        <div
          className="
            features-grid
            mt-10
            grid
            items-stretch
            gap-3.5
            md:grid-cols-2
            lg:mt-11
          "
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}