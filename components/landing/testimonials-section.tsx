"use client";

import { useRef } from "react";
import { Quote, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Aima Khan",
    role: "University Student",
    text: "We used to scroll through old messages just to remember who paid for what. Now everyone can see expenses and balances clearly.",
  },
  {
    name: "Ali Raza",
    role: "Young Professional",
    text: "Splitting bills feels much easier when everyone knows exactly what they owe and what has already been settled.",
  },
  {
    name: "Sara Ahmed",
    role: "Flatmate",
    text: "Chores are finally clear. We know whose turn it is without having to keep reminding each other in the group chat.",
  },
  {
    name: "Hamza Malik",
    role: "Shared Apartment Resident",
    text: "The shared shopping list means we no longer buy the same things twice or forget what the apartment actually needs.",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".testimonial-intro",
        {
          y: 30,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        ".testimonial-card",
        {
          y: 35,
          autoAlpha: 0,
          scale: 0.98,
        },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonial-cards",
            start: "top 82%",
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
      id="stories"
      className="
        relative
        overflow-hidden
        border-y
        border-[#EEEAFB]
        bg-[#FAF9FE]
        py-20
        md:py-24
        lg:py-28
      "
    >
      {/* Soft decorative background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-24
          -top-32
          h-[330px]
          w-[330px]
          rounded-full
          bg-[#F0ECFF]
          blur-[2px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-40
          right-[10%]
          h-[360px]
          w-[360px]
          rounded-full
          bg-[#F3F0FF]
          opacity-70
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          max-w-[1180px]
          items-center
          gap-14
          px-5
          md:px-6
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-20
        "
      >
        {/* =========================
            LEFT SIDE
        ========================== */}
        <div className="testimonial-intro lg:pr-4">
          <p
            className="
              text-[12px]
              font-semibold
              uppercase
              tracking-[0.18em]
              text-[#5B3DF5]
              sm:text-[13px]
            "
          >
            Roommate Stories
          </p>

          <h2
            className="
              mt-5
              max-w-[440px]
              text-[36px]
              font-bold
              leading-[1.08]
              tracking-[-0.05em]
              text-[#5B3DF5]
              sm:text-[42px]
              lg:text-[48px]
            "
          >
            What shared living feels like with NestMate.
          </h2>

          <p
            className="
              mt-5
              max-w-[440px]
              text-[15px]
              leading-[1.8]
              text-[#5F6470]
            "
          >
            Less confusion, fewer reminders, and a clearer way for everyone to
            stay on top of everyday household responsibilities.
          </p>

          {/* Rating */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-[24px] font-bold tracking-[-0.03em] text-[#111827]">
              4.9
            </span>

            <div className="flex items-center gap-1 text-[#5B3DF5]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-[17px] w-[17px] fill-current"
                  strokeWidth={1.5}
                />
              ))}
            </div>
          </div>

          <p className="mt-2 text-[11px] leading-[1.6] text-[#8A8D95]">
            Based on feedback from people sharing homes with roommates.
          </p>

          {/* Small avatars */}
          <div className="mt-7 flex items-center">
            {["AK", "AR", "SA", "HM"].map((initials, index) => (
              <div
                key={initials}
                className={`
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border-[3px]
                  border-[#FAF9FE]
                  bg-[#EEEAFE]
                  text-[9px]
                  font-bold
                  text-[#5B3DF5]
                  ${index !== 0 ? "-ml-2" : ""}
                `}
              >
                {initials}
              </div>
            ))}

            <span className="ml-3 text-[11px] font-medium text-[#5F6470]">
              Shared homes, better organized
            </span>
          </div>
        </div>

        {/* =========================
            RIGHT SIDE
        ========================== */}
        <div
          className="
            testimonial-cards
            grid
            gap-4
            sm:grid-cols-2
            sm:items-start
          "
        >
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-4">
            <TestimonialCard testimonial={testimonials[0]} />

            <TestimonialCard testimonial={testimonials[2]} />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-4 sm:mt-10">
            <TestimonialCard testimonial={testimonials[1]} />

            <TestimonialCard testimonial={testimonials[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: {
    name: string;
    role: string;
    text: string;
  };
}) {
  return (
    <article
      className="
        testimonial-card
        group
        rounded-[18px]
        border
        border-[#DDD7F8]
        bg-white
        p-5
        shadow-[0_10px_32px_rgba(55,48,95,0.06)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#BEB1FF]
        hover:shadow-[0_18px_40px_rgba(91,61,245,0.11)]
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-[11px]
          bg-[#F3F0FF]
          text-[#5B3DF5]
        "
      >
        <Quote className="h-5 w-5" strokeWidth={1.8} />
      </div>

      <p className="mt-5 text-[13px] leading-[1.75] text-[#3F4148]">
        “{testimonial.text}”
      </p>

      <div className="mt-5 border-t border-[#F0EFF5] pt-4">
        <p className="text-[12px] font-semibold text-[#5B3DF5]">
          {testimonial.name}
        </p>

        <p className="mt-1 text-[10px] text-[#8A8D95]">
          {testimonial.role}
        </p>
      </div>
    </article>
  );
}