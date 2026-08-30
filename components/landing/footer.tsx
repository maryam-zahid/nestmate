import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-neutral-950"
        >
          NestMate
        </Link>

        <p className="text-sm text-neutral-400">
          Shared living, simplified.
        </p>

        <div className="flex gap-5">
          <Link
            href="/login"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="text-sm font-medium text-blue-600"
          >
            Get started
          </Link>
        </div>
      </div>
    </footer>
  );
}