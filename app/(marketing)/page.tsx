export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-2xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
          Shared living, simplified
        </p>

        <h1 className="text-5xl font-semibold tracking-tight text-neutral-950 md:text-7xl">
          NestMate
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-600 md:text-lg">
          Manage shared expenses, household chores, shopping, and everyday
          responsibilities with your roommates in one organized place.
        </p>
      </div>
    </main>
  );
}