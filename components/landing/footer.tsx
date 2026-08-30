import Link from "next/link";

import NestMateLogo from "@/components/layout/nestmate-logo";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Expenses", href: "#expenses" },
    { label: "Chores", href: "#chores" },
    { label: "Shopping", href: "#shopping" },
  ],

  Explore: [
    { label: "How NestMate Helps", href: "#experience" },
    { label: "Roommate Stories", href: "#stories" },
    { label: "Get Started", href: "/signup" },
  ],

  Account: [
    { label: "Log in", href: "/login" },
    { label: "Create account", href: "/signup" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="
        border-t
        border-[var(--border)]
        bg-[var(--surface-soft)]
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1180px]
          px-5
          pb-7
          pt-14
          md:px-6
          md:pt-16
        "
      >
        {/* Main Footer */}
        <div
          className="
            grid
            gap-10
            sm:grid-cols-2
            lg:grid-cols-[1.45fr_0.8fr_0.9fr_0.8fr]
            lg:gap-12
          "
        >
          {/* Brand */}
          <div className="max-w-[340px]">
            <NestMateLogo />

            <p
              className="
                mt-5
                text-[14px]
                leading-[1.75]
                text-[var(--text-secondary)]
              "
            >
              One shared place for household expenses, chores, shopping, and
              everyday responsibilities.
            </p>

            <div
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[var(--border)]
                bg-white
                px-3
                py-2
              "
            >
              <span
                className="
                  h-2
                  w-2
                  rounded-full
                  bg-[var(--brand)]
                "
              />

              <span
                className="
                  text-[11px]
                  font-medium
                  text-[var(--text-secondary)]
                "
              >
                Shared living, simplified.
              </span>
            </div>
          </div>

          <FooterColumn
            title="Product"
            links={footerLinks.Product}
          />

          <FooterColumn
            title="Explore"
            links={footerLinks.Explore}
          />

          <FooterColumn
            title="Account"
            links={footerLinks.Account}
          />
        </div>

        {/* Bottom */}
        <div
          className="
            mt-12
            flex
            flex-col
            gap-4
            border-t
            border-[var(--border)]
            pt-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-[11px] text-[#8A8D95]">
            © 2026 NestMate. Built for better shared living.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="
                text-[11px]
                text-[var(--text-secondary)]
                transition-colors
                duration-200
                hover:text-[var(--brand)]
              "
            >
              Log in
            </Link>

            <span className="h-1 w-1 rounded-full bg-[#CCC9D4]" />

            <Link
              href="/signup"
              className="
                text-[11px]
                font-semibold
                text-[var(--brand)]
              "
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}) {
  return (
    <div>
      <h3
        className="
          text-[12px]
          font-semibold
          uppercase
          tracking-[0.1em]
          text-[var(--text-primary)]
        "
      >
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="
                text-[13px]
                text-[var(--text-secondary)]
                transition-colors
                duration-200
                hover:text-[var(--brand)]
              "
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}