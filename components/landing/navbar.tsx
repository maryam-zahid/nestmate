import Link from "next/link";

import NestMateLogo from "@/components/layout/nestmate-logo";

export default function Navbar() {
  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        border-b border-[#EEEFF4]
        bg-white/95
        backdrop-blur-xl
      "
    >
      <div
        className="
          mx-auto
          flex h-[72px]
          w-full max-w-[1440px]
          items-center
          px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* Logo */}
        <div className="shrink-0">
          <NestMateLogo />
        </div>

        {/* Right Side */}
        <div className="ml-auto flex items-center">
          {/* Main Navigation */}
          <nav className="hidden items-center gap-9 lg:flex">
            <a
              href="#features"
              className="
                text-[13px]
                font-semibold
                text-[#3F4148]
                transition-colors
                duration-200
                hover:text-[#5B3DF5]
              "
            >
              Features
            </a>

            <a
              href="#expenses"
              className="
                text-[13px]
                font-semibold
                text-[#3F4148]
                transition-colors
                duration-200
                hover:text-[#5B3DF5]
              "
            >
              Expenses
            </a>

            <a
              href="#chores"
              className="
                text-[13px]
                font-semibold
                text-[#3F4148]
                transition-colors
                duration-200
                hover:text-[#5B3DF5]
              "
            >
              Chores
            </a>

            <a
              href="#shopping"
              className="
                text-[13px]
                font-semibold
                text-[#3F4148]
                transition-colors
                duration-200
                hover:text-[#5B3DF5]
              "
            >
              Shopping
            </a>

            <a
              href="#about"
              className="
                text-[13px]
                font-semibold
                text-[#3F4148]
                transition-colors
                duration-200
                hover:text-[#5B3DF5]
              "
            >
              About Us
            </a>
          </nav>

          {/* Authentication Buttons */}
          <div className="ml-16 flex items-center gap-3 xl:ml-20">
            {/* LOGIN */}
            <Link
              href="/login"
              className="
                inline-flex
                h-10
                min-w-[82px]
                items-center
                justify-center
                rounded-[9px]
                border
                border-[#E4DFFF]
                bg-[#F7F5FF]
                px-5
                text-[13px]
                font-semibold
                text-[#5B3DF5]
                transition-all
                duration-200
                hover:border-[#D8D0FF]
                hover:bg-[#F0ECFF]
              "
            >
              Log in
            </Link>

            {/* GET STARTED */}
            <Link
              href="/signup"
              className="
                inline-flex
                h-10
                min-w-[108px]
                items-center
                justify-center
                rounded-[9px]
                bg-[#5B3DF5]
                px-5
                text-[13px]
                font-semibold
                text-white
                shadow-[0_6px_18px_rgba(91,61,245,0.22)]
                transition-all
                duration-200
                hover:-translate-y-[1px]
                hover:bg-[#4F35DC]
                hover:shadow-[0_8px_22px_rgba(91,61,245,0.28)]
              "
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}