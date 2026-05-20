export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center font-sans dark:bg-black">
      <h1 className="text-5xl font-semibold tracking-tight text-black sm:text-7xl dark:text-zinc-50">
        Hello, KHO.
      </h1>
      <p className="mt-6 max-w-md text-lg text-zinc-600 dark:text-zinc-400">
        Phase 1 is live. Next.js + TypeScript + Tailwind, deployed via GitHub Actions.
      </p>
    </main>
  );
}
