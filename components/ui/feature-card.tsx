import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article
      className="
        feature-card
        group
        flex
        min-h-[138px]
        items-start
        gap-4
        rounded-[18px]
        border
        border-[#E8E7EF]
        bg-white
        p-5
        shadow-[0_6px_22px_rgba(55,48,95,0.035)]
        transition-[border-color,box-shadow]
        duration-300
        hover:border-[#D8D1FF]
        hover:shadow-[0_14px_34px_rgba(91,61,245,0.08)]
        sm:p-5
      "
    >
      {/* Icon */}
      <div
        className="
          feature-icon
          flex
          h-[46px]
          w-[46px]
          shrink-0
          items-center
          justify-center
          rounded-[13px]
          bg-[#F3F0FF]
          text-[#5B3DF5]
        "
      >
        <Icon
          className="h-[21px] w-[21px]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 pt-[1px]">
        <div className="flex items-start justify-between gap-3">
          <h3
            className="
              text-[16px]
              font-semibold
              leading-[1.35]
              tracking-[-0.025em]
              text-[#111827]
            "
          >
            {title}
          </h3>

          <ArrowUpRight
            className="
              feature-arrow
              h-[16px]
              w-[16px]
              shrink-0
              text-[#BCB9C8]
            "
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        <p
          className="
            mt-2.5
            max-w-[410px]
            text-[13px]
            leading-[1.65]
            text-[#5F6470]
          "
        >
          {description}
        </p>
      </div>
    </article>
  );
}