
interface SkeletonProps {
  type?: 'page' | 'card' | 'text';
}

export default function Skeleton({
  type = 'page',
}: SkeletonProps) {
  if (type === 'card') {
    return (
      <div className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <div className="h-48 bg-slate-700" />

        <div className="space-y-4 p-6">
          <div className="h-5 w-2/3 rounded bg-slate-700" />
          <div className="h-3 w-full rounded bg-slate-700" />
          <div className="h-3 w-4/5 rounded bg-slate-700" />
          <div className="h-10 w-full rounded bg-slate-700" />
        </div>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-4 w-3/4 rounded bg-slate-700" />
        <div className="h-4 w-full rounded bg-slate-700" />
        <div className="h-4 w-5/6 rounded bg-slate-700" />
      </div>
    );
  }

  return (
    <section className="min-h-screen px-5 py-16">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-4 w-36 rounded bg-slate-700" />
        <div className="mt-5 h-12 w-2/3 max-w-lg rounded bg-slate-700" />

        <div className="mt-6 h-4 w-full max-w-xl rounded bg-slate-700" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} type="card" />
          ))}
        </div>
      </div>
    </section>
  );
}