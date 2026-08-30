type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  maxWidth?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  maxWidth = "760px",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div
      className={alignment}
      style={{
        maxWidth,
      }}
    >
      {eyebrow && (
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
          {eyebrow}
        </p>
      )}

      <h2
        className="
          mt-5
          text-[34px]
          font-bold
          leading-[1.12]
          tracking-[-0.045em]
          text-[#5B3DF5]
          sm:text-[40px]
          lg:text-[48px]
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mx-auto
            mt-5
            max-w-[650px]
            text-[15px]
            font-normal
            leading-[1.8]
            text-[#5F6470]
            sm:text-[16px]
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}