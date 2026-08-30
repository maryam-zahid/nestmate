"use client";

import { useRef } from "react";

import {
  CircleDollarSign,
  ClipboardCheck,
  ReceiptText,
  ShoppingCart,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import InfoCard from "@/components/ui/info-card";
import SectionHeading from "@/components/ui/section-heading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const problems = [
  {
    icon: CircleDollarSign,
    title: "Who owes whom?",
    description:
      "Shared bills quickly become confusing when everyone pays for different things.",
  },
  {
    icon: ReceiptText,
    title: "Who paid the bill?",
    description:
      "Important expenses often get buried inside chats, notes, and old messages.",
  },
  {
    icon: ClipboardCheck,
    title: "Whose turn is it?",
    description:
      "Household chores are easy to forget when responsibilities are not clearly assigned.",
  },
  {
    icon: ShoppingCart,
    title: "What do we still need?",
    description:
      "Shopping gets repeated or forgotten when everyone keeps a separate list.",
  },
];

export default function ProblemsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".problems-heading",
        {
          y: 28,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="overflow-hidden bg-[#FAFAFC] py-24 md:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-6">
        <div className="problems-heading">
          <SectionHeading
            eyebrow="The Everyday Problem"
            title="Living together should not feel complicated."
            description="Roommates often manage household responsibilities through messages, spreadsheets, notes, and memory. NestMate brings those everyday responsibilities into one shared place."
            maxWidth="780px"
          />
        </div>

        <div
          className="
            mt-14
            grid
            items-stretch
            gap-4
            sm:grid-cols-2
            lg:mt-16
            lg:grid-cols-4
          "
        >
          {problems.map((problem) => (
            <InfoCard
              key={problem.title}
              icon={problem.icon}
              title={problem.title}
              description={problem.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}