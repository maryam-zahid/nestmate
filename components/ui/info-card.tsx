import type { LucideIcon } from "lucide-react";

type InfoCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

export default function InfoCard({
  icon: Icon,
  title,
  description,
  className = "",
}: InfoCardProps) {
  return (
    <article
      className={`
        group
        flex
        h-full
        min-h-[310px]
        flex-col
        items-center
        rounded-[16px]
        border
        border-[#E4E2EC]
        bg-white
        px-6
        py-8
        text-center
        shadow-[0_8px_28px_rgba(48,40,90,0.06)]
        transition-all
        duration-300
        hover:-translate-y-[6px]
        hover:border-[#D7D0FF]
        hover:shadow-[0_18px_42px_rgba(91,61,245,0.11)]
        ${className}
      `}
    >
      {/* Icon */}
      <div
        className="
          flex
          h-[66px]
          w-[66px]
          shrink-0
          items-center
          justify-center
          rounded-full
          bg-[#F3F0FF]
          text-[#5B3DF5]
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:bg-[#ECE7FF]
        "
      >
        <Icon
          className="h-[26px] w-[26px]"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>

      {/* Title */}
      <h3
        className="
          mt-7
          text-[17px]
          font-bold
          leading-[1.35]
          tracking-[-0.025em]
          text-[#5B3DF5]
        "
      >
        {title}
      </h3>

      {/* Small Purple Line */}
      <div
        className="
          mt-4
          h-[2px]
          w-8
          rounded-full
          bg-[#5B3DF5]
        "
      />

      {/* Description */}
      <p
        className="
          mt-5
          max-w-[220px]
          text-[14px]
          font-normal
          leading-[1.7]
          text-[#5F6470]
        "
      >
        {description}
      </p>
    </article>
  );
}