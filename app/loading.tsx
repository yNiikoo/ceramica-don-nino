export default function Loading() {
  return (
    <main className="min-h-screen bg-charcoal text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6">
        <div className="mb-8 h-2 w-32 animate-pulse rounded-full bg-gold" />
        <div className="space-y-4">
          <div className="h-16 w-full max-w-3xl animate-pulse rounded bg-white/10" />
          <div className="h-16 w-full max-w-2xl animate-pulse rounded bg-white/10" />
          <div className="h-5 w-full max-w-lg animate-pulse rounded bg-white/10" />
        </div>
      </div>
    </main>
  );
}
