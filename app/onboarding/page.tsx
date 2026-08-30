import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const user = await currentUser();

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center">
        <p className="text-sm text-neutral-500">
          Authentication successful
        </p>

        <h1 className="mt-3 text-4xl font-semibold text-neutral-950">
          Welcome {user?.firstName ?? "to NestMate"}
        </h1>

        <p className="mt-4 text-neutral-600">
          Next you will create a new household or join an existing household.
        </p>
      </div>
    </main>
  );
}