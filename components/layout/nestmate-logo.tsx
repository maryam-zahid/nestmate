import Link from "next/link";
import { House } from "lucide-react";

export default function NestMateLogo() {
  return (
    <Link
      href="/"
      aria-label="NestMate home"
      className="inline-flex shrink-0 items-center gap-2"
    >
      <span
        className="
          flex h-8 w-8
          items-center justify-center
          rounded-[9px]
          bg-[#F3F0FF]
          text-[#5B3DF5]
        "
      >
        <House
          className="h-[18px] w-[18px]"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </span>

      <span
        className="
          text-[18px]
          font-extrabold
          tracking-[-0.045em]
          text-[#5B3DF5]
        "
      >
        NestMate
      </span>
    </Link>
  );
}