"use client";

import { useRef } from "react";
import {
  CalendarDays,
  ShoppingCart,
  WalletCards,
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function ProductPreview() {
  const previewRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".preview-circle", {
        scale: 0.88,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".floating-card", {
        opacity: 0,
        scale: 0.92,
        y: 30,
        duration: 0.8,
        stagger: 0.13,
        ease: "power3.out",
      });

      gsap.to(".expense-card", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".chore-card", {
        y: 9,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".shopping-card", {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    {
      scope: previewRef,
    }
  );

  return (
    <div
      ref={previewRef}
      className="
        relative
        mx-auto
        min-h-[560px]
        w-full
        max-w-[720px]
      "
    >
      {/* ONLY ONE CIRCLE */}
      <div
        className="
          preview-circle
          absolute
          left-1/2
          top-1/2
          h-[530px]
          w-[530px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#F3F0FF]
        "
      />

      {/* EXPENSE CARD */}
      <article
        className="
          floating-card
          expense-card
          absolute
          left-[5%]
          top-[20%]
          z-10
          w-[250px]
          rounded-[22px]
          border
          border-[#E8E7EF]
          bg-white
          p-5
          shadow-[0_20px_50px_rgba(55,48,95,0.10)]
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-[13px]
              bg-[#F3F0FF]
              text-[#5B3DF5]
            "
          >
            <WalletCards
              className="h-5 w-5"
              strokeWidth={2}
            />
          </div>

          <div>
            <h3
              className="
                text-[14px]
                font-semibold
                tracking-[-0.02em]
                text-[#111827]
              "
            >
              Electricity Bill
            </h3>

            <p className="mt-0.5 text-[11px] text-[#8A8D95]">
              Shared Expense
            </p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[11px] text-[#8A8D95]">
            Total
          </p>

          <p
            className="
              mt-1
              text-[24px]
              font-bold
              tracking-[-0.03em]
              text-[#111827]
            "
          >
            Rs. 12,000
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-[10px] text-[#8A8D95]">
            Paid by Ali
          </p>

          <span
            className="
              whitespace-nowrap
              rounded-full
              bg-[#FFF1F0]
              px-3
              py-1.5
              text-[9px]
              font-semibold
              text-[#F04438]
            "
          >
            You owe Rs. 3,000
          </span>
        </div>
      </article>

      {/* CHORE CARD */}
      <article
        className="
          floating-card
          chore-card
          absolute
          right-[3%]
          top-[30%]
          z-20
          w-[235px]
          rounded-[22px]
          border
          border-[#E8E7EF]
          bg-white
          p-5
          shadow-[0_20px_50px_rgba(55,48,95,0.10)]
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-[13px]
              bg-[#F3F0FF]
              text-[#5B3DF5]
            "
          >
            <CalendarDays
              className="h-5 w-5"
              strokeWidth={2}
            />
          </div>

          <div>
            <h3
              className="
                text-[14px]
                font-semibold
                tracking-[-0.02em]
                text-[#111827]
              "
            >
              Kitchen Cleaning
            </h3>

            <p className="mt-0.5 text-[11px] text-[#8A8D95]">
              Household Chore
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] text-[#8A8D95]">
              Assigned to
            </p>

            <p className="mt-1 text-[13px] font-semibold text-[#111827]">
              Aima
            </p>
          </div>

          <span
            className="
              whitespace-nowrap
              rounded-full
              bg-[#FFF4ED]
              px-3
              py-1.5
              text-[9px]
              font-semibold
              text-[#E36D22]
            "
          >
            Due Today
          </span>
        </div>
      </article>

      {/* SHOPPING CARD */}
      <article
        className="
          floating-card
          shopping-card
          absolute
          bottom-[12%]
          left-1/2
          z-30
          w-[270px]
          -translate-x-1/2
          rounded-[22px]
          border
          border-[#E8E7EF]
          bg-white
          p-5
          shadow-[0_20px_50px_rgba(55,48,95,0.10)]
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-[13px]
              bg-[#F3F0FF]
              text-[#5B3DF5]
            "
          >
            <ShoppingCart
              className="h-5 w-5"
              strokeWidth={2}
            />
          </div>

          <div>
            <h3
              className="
                text-[14px]
                font-semibold
                tracking-[-0.02em]
                text-[#111827]
              "
            >
              Shopping List
            </h3>

            <p className="mt-0.5 text-[11px] text-[#8A8D95]">
              Shared household list
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] text-[#8A8D95]">
              Needed
            </p>

            <p className="mt-1 text-[12px] font-medium text-[#3F4148]">
              Milk · Eggs · Detergent
            </p>
          </div>

          <span
            className="
              whitespace-nowrap
              rounded-full
              bg-[#F3F0FF]
              px-3
              py-1.5
              text-[9px]
              font-semibold
              text-[#5B3DF5]
            "
          >
            5 items
          </span>
        </div>
      </article>
    </div>
  );
}