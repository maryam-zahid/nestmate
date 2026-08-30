// "use client";

// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// import ProductPreview from "./product-preview";

// gsap.registerPlugin(useGSAP);

// export default function Hero() {
//   const heroRef = useRef<HTMLElement>(null);

//   useGSAP(
//     () => {
//       const timeline = gsap.timeline({
//         defaults: {
//           ease: "power3.out",
//         },
//       });

//       timeline
//         .from(".hero-heading-line", {
//           y: 55,
//           opacity: 0,
//           duration: 0.8,
//           stagger: 0.1,
//         })
//         .from(
//           ".hero-copy",
//           {
//             y: 24,
//             opacity: 0,
//             duration: 0.65,
//           },
//           "-=0.4"
//         )
//         .from(
//           ".hero-cta",
//           {
//             y: 20,
//             opacity: 0,
//             duration: 0.6,
//           },
//           "-=0.35"
//         );
//     },
//     {
//       scope: heroRef,
//     }
//   );

//   return (
//     <section
//       ref={heroRef}
//       className="
//         relative
//         overflow-hidden
//         bg-white
//         pb-20
//         pt-[118px]
//         lg:pb-24
//         lg:pt-[122px]
//       "
//     >
//       {/* Soft background shape behind dashboard */}
//       <div
//         className="
//           pointer-events-none
//           absolute
//           left-[58%]
//           top-[88px]
//           h-[620px]
//           w-[620px]
//           rounded-full
//           bg-[#F3F0FF]
//         "
//       />

//       <div
//         className="
//           relative
//           mx-auto
//           grid
//           max-w-[1440px]
//           items-center
//           gap-14
//           px-8
//           lg:grid-cols-[0.72fr_1.28fr]
//           lg:gap-14
//           lg:px-10
//           xl:px-12
//         "
//       >
//         {/* LEFT CONTENT */}
//         <div className="relative z-10 max-w-[520px]">
//           <h1
//   className="
//     max-w-[500px]
//     text-[52px]
//     font-extrabold
//     leading-[1.04]
//     tracking-[-0.055em]
//     text-[#5B3DF5]
//     sm:text-[58px]
//     lg:text-[64px]
//   "
// >
//   <span className="hero-heading-line block">
//     Shared living,
//   </span>

//   <span className="hero-heading-line block">
//     perfectly
//   </span>

//   <span className="hero-heading-line block">
//     synced.
//   </span>
// </h1>
//           <p
//             className="
//               hero-copy
//               mt-7
//               max-w-[470px]
//               text-[16px]
//               leading-[1.9]
//               text-[#5F6470]
//             "
//           >
//             Manage shared expenses, household chores, and shopping with your
//             roommates — all in one organized place.
//           </p>

//           <div className="hero-cta mt-9">
//             <Link
//               href="/signup"
//               className="
//                 group
//                 inline-flex
//                 h-13
//                 items-center
//                 justify-center
//                 gap-3
//                 rounded-[10px]
//                 bg-[#5B3DF5]
//                 px-7
//                 text-[14px]
//                 font-semibold
//                 text-white
//                 shadow-[0_12px_30px_rgba(91,61,245,0.25)]
//                 transition-all
//                 duration-300
//                 hover:-translate-y-0.5
//                 hover:bg-[#4F35DC]
//               "
//             >
//               Create your Nest

//               <ArrowRight
//                 className="
//                   h-4 w-4
//                   transition-transform
//                   duration-300
//                   group-hover:translate-x-1
//                 "
//                 strokeWidth={2}
//               />
//             </Link>
//           </div>
//         </div>

//         {/* RIGHT PRODUCT PREVIEW */}
//         <div className="relative z-10">
//           <ProductPreview />
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import ProductPreview from "./product-preview";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-heading-line", {
          y: 55,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
        })
        .from(
          ".hero-description",
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.4"
        )
        .from(
          ".hero-action",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.35"
        );
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      className="
        relative
        overflow-hidden
        bg-white
        pb-16
        pt-[118px]
        lg:min-h-[700px]
        lg:pb-20
        lg:pt-[120px]
      "
    >
      <div
        className="
          mx-auto
          grid
          w-full
          max-w-[1440px]
          items-center
          gap-12
          px-8
          lg:grid-cols-[0.72fr_1.28fr]
          lg:gap-10
          lg:px-10
          xl:px-12
        "
      >
        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-[520px]">
          <h1
            className="
              max-w-[510px]
              text-[52px]
              font-extrabold
              leading-[1.04]
              tracking-[-0.055em]
              text-[#5B3DF5]
              sm:text-[58px]
              lg:text-[64px]
            "
          >
            <span className="hero-heading-line block">
              Shared living,
            </span>

            <span className="hero-heading-line block">
              perfectly
            </span>

            <span className="hero-heading-line block">
              synced.
            </span>
          </h1>

          <p
            className="
              hero-description
              mt-7
              max-w-[455px]
              text-[16px]
              font-normal
              leading-[1.85]
              text-[#5F6470]
            "
          >
            Manage shared expenses, household chores, and shopping with your
            roommates — all in one organized place.
          </p>

          <div className="hero-action mt-9">
            <Link
              href="/signup"
              className="
                group
                inline-flex
                h-12
                items-center
                justify-center
                gap-3
                rounded-[10px]
                bg-[#5B3DF5]
                px-7
                text-[14px]
                font-semibold
                text-white
                shadow-[0_12px_30px_rgba(91,61,245,0.22)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-[#4F35DC]
                hover:shadow-[0_16px_35px_rgba(91,61,245,0.28)]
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

        {/* RIGHT VISUAL */}
        <div className="relative z-10">
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}