export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16">
      <section aria-labelledby="not-found-title" className="w-full border-l-4 border-primary bg-surface p-8 shadow-sm">
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 id="not-found-title" className="mt-2 text-3xl font-bold text-main">
          Page not found
        </h1>
      </section>
    </main>
  );
}
