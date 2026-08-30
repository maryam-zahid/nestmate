"use client";

import { useRef, type ReactNode } from "react";
import {
  Bell,
  Check,
  ClipboardCheck,
  ReceiptText,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current;

      // Continuous line draw
      if (path) {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 72%",
            scrub: 1,
          },
        });
      }

      // Heading
      gsap.fromTo(
        ".journey-heading",
        {
          y: 28,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".journey-heading",
            start: "top 82%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      // Each card separately
      const cards =
        gsap.utils.toArray<HTMLElement>(".journey-step");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 42,
            autoAlpha: 0,
            scale: 0.98,
          },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              end: "bottom 16%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      });

      // Final badge
      gsap.fromTo(
        ".synced-badge",
        {
          y: 20,
          autoAlpha: 0,
          scale: 0.92,
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: ".synced-badge",
            start: "top 90%",
            toggleActions: "play reverse play reverse",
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
      id="experience"
      className="relative overflow-hidden bg-white py-24 md:py-28 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-6">
        {/* Heading */}
        <div className="journey-heading mx-auto max-w-[820px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#5B3DF5] sm:text-[13px]">
            How NestMate Helps
          </p>

          <h2 className="mt-5 text-[36px] font-bold leading-[1.08] tracking-[-0.05em] text-[#5B3DF5] sm:text-[42px] lg:text-[52px]">
            From chaos to one shared home.
          </h2>

          <p className="mx-auto mt-5 max-w-[630px] text-[15px] leading-[1.8] text-[#5F6470] sm:text-[16px]">
            NestMate connects everything that happens at home so roommates stay
            organized, informed, and stress-free.
          </p>
        </div>

        {/* Flow */}
      <div
  className="
    journey-grid
    relative
    mt-20
    flex
    flex-col
    gap-24
    lg:gap-28
  "
>
          {/* Desktop path */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
viewBox="0 0 1000 1250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Base line */}
            <path
             d="
  M 430 150

  C 560 150, 620 165, 670 220
  C 710 265, 735 300, 790 320

  C 830 335, 850 375, 850 420

  C 850 475, 810 510, 750 535
  C 680 565, 610 585, 530 610

  C 450 635, 390 665, 350 715

  C 315 760, 325 805, 370 835
  C 420 870, 500 880, 590 900

  C 680 920, 755 945, 805 995

  C 845 1035, 850 1085, 820 1125

  C 795 1160, 765 1180, 735 1205
"
              fill="none"
              stroke="#E6E1FF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Active line */}
            <path
              ref={pathRef}
              d="
  M 430 150

  C 560 150, 620 165, 670 220
  C 710 265, 735 300, 790 320

  C 830 335, 850 375, 850 420

  C 850 475, 810 510, 750 535
  C 680 565, 610 585, 530 610

  C 450 635, 390 665, 350 715

  C 315 760, 325 805, 370 835
  C 420 870, 500 880, 590 900

  C 680 920, 755 945, 805 995

  C 845 1035, 850 1085, 820 1125

  C 795 1160, 765 1180, 735 1205
"
              fill="none"
              stroke="#5B3DF5"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* STEP 1 */}
          <JourneyStep
  number="01"
  label="Expenses"
  className="lg:self-start lg:ml-[70px]"
>
            <div className="flex items-start gap-4">
              <StepIcon>
                <ReceiptText className="h-6 w-6" />
              </StepIcon>

              <div>
                <h3 className="text-[18px] font-semibold text-[#111827]">
                  Add & split expenses
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#5F6470]">
                  Add an expense, choose who paid, and let NestMate calculate
                  everyone&apos;s share automatically.
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E8E7EF]">
              <div className="flex items-center justify-between px-4 py-3.5">
                <div>
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Electricity Bill
                  </p>

                  <p className="mt-1 text-[10px] text-[#8A8D95]">
                    Paid by Ali
                  </p>
                </div>

                <p className="text-[12px] font-semibold text-[#111827]">
                  Rs. 12,000
                </p>
              </div>

              <div className="border-t border-[#ECEAF2] px-4 py-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <UserRound className="h-4 w-4 text-[#5B3DF5]" />

                    <span className="text-[12px] font-medium text-[#3F4148]">
                      You owe
                    </span>
                  </div>

                  <span className="text-[12px] font-semibold text-[#5B3DF5]">
                    Rs. 3,000
                  </span>
                </div>
              </div>
            </div>
          </JourneyStep>

          {/* STEP 2 */}
          <JourneyStep
  number="02"
  label="Chores"
  className="lg:self-end lg:mr-[70px]"
>
            <div className="flex items-start gap-4">
              <StepIcon>
                <ClipboardCheck className="h-6 w-6" />
              </StepIcon>

              <div>
                <h3 className="text-[18px] font-semibold text-[#111827]">
                  Manage household chores
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#5F6470]">
                  Assign chores, set due dates, and keep recurring household
                  tasks organized.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-[14px] border border-[#E8E7EF] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full border-2 border-[#CFC8FF]" />

                <div>
                  <p className="text-[12px] font-semibold text-[#111827]">
                    Kitchen Cleaning
                  </p>

                  <p className="mt-1 text-[10px] text-[#8A8D95]">
                    Assigned to Aima
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[#F3F0FF] px-3 py-1.5 text-[10px] font-semibold text-[#5B3DF5]">
                Due Today
              </span>
            </div>
          </JourneyStep>

          {/* STEP 3 */}
          <JourneyStep
  number="03"
  label="Shopping"
  className="lg:self-start lg:ml-[70px]"
>
            <div className="flex items-start gap-4">
              <StepIcon>
                <ShoppingCart className="h-6 w-6" />
              </StepIcon>

              <div>
                <h3 className="text-[18px] font-semibold text-[#111827]">
                  Shop together
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#5F6470]">
                  Keep one shared household shopping list and check items off
                  when they are purchased.
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E8E7EF]">
              <ShoppingRow label="Milk" checked />
              <ShoppingRow label="Eggs" />
              <ShoppingRow label="Detergent" />
            </div>
          </JourneyStep>

          {/* STEP 4 */}
          <JourneyStep
  number="04"
  label="Stay In Sync"
  className="lg:self-end lg:mr-[70px]"
>
            <div className="flex items-start gap-4">
              <StepIcon>
                <Bell className="h-6 w-6" />
              </StepIcon>

              <div>
                <h3 className="text-[18px] font-semibold text-[#111827]">
                  Stay in sync
                </h3>

                <p className="mt-2 text-[13px] leading-[1.7] text-[#5F6470]">
                  Everyone sees important household changes, so nothing gets
                  missed.
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[14px] border border-[#E8E7EF]">
              <ActivityRow
                initial="A"
                text="Ali added Electricity Bill"
                time="Just now"
              />

              <ActivityRow
                initial="S"
                text="Sara purchased Milk"
                time="5 min ago"
              />

              <ActivityRow
                initial="A"
                text="Aima completed Kitchen Cleaning"
                time="15 min ago"
              />
            </div>
          </JourneyStep>

          {/* Final badge */}
          <div
  className="
    synced-badge
    relative
    z-20
    self-end
    lg:mr-[150px]
  "
>
            <div
              className="
                inline-flex
                items-center
                gap-2.5
                rounded-full
                bg-[#5B3DF5]
                px-5
                py-3
                text-[13px]
                font-semibold
                text-white
                shadow-[0_12px_30px_rgba(91,61,245,0.25)]
              "
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#5B3DF5]">
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>

              Household synced
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function JourneyStep({
  number,
  label,
  children,
  className = "",
}: {
  number: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`
        journey-step
        relative
        z-10
        w-full
        max-w-[440px]
        ${className}
      `}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5B3DF5] text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(91,61,245,0.20)]">
          {number}
        </span>

        <span className="text-[13px] font-bold uppercase tracking-[0.05em] text-[#5B3DF5]">
          {label}
        </span>
      </div>

      <div
        className="
          rounded-[20px]
          border
          border-[#E8E7EF]
          bg-white
          p-5
          shadow-[0_14px_38px_rgba(55,48,95,0.07)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#D9D2FF]
          hover:shadow-[0_20px_46px_rgba(91,61,245,0.10)]
        "
      >
        {children}
      </div>
    </article>
  );
}

function StepIcon({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[#F3F0FF] text-[#5B3DF5]">
      {children}
    </div>
  );
}

function ShoppingRow({
  label,
  checked = false,
}: {
  label: string;
  checked?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#ECEAF2] px-4 py-3.5 last:border-0">
      <span
        className={`
          flex
          h-5
          w-5
          items-center
          justify-center
          rounded-full
          border
          ${
            checked
              ? "border-[#5B3DF5] bg-[#5B3DF5]"
              : "border-[#CFC8FF] bg-white"
          }
        `}
      >
        {checked && (
          <Check
            className="h-3 w-3 text-white"
            strokeWidth={2.5}
          />
        )}
      </span>

      <span className="text-[12px] font-medium text-[#3F4148]">
        {label}
      </span>
    </div>
  );
}

function ActivityRow({
  initial,
  text,
  time,
}: {
  initial: string;
  text: string;
  time: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#ECEAF2] px-4 py-3.5 last:border-0">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3F0FF] text-[10px] font-bold text-[#5B3DF5]">
          {initial}
        </span>

        <span className="text-[11px] font-medium text-[#3F4148]">
          {text}
        </span>
      </div>

      <span className="shrink-0 text-[9px] text-[#8A8D95]">
        {time}
      </span>
    </div>
  );
}