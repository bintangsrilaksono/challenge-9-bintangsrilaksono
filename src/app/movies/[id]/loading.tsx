// app/movies/[id]/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center justify-center h-[60vh] text-white/70">
      <div className="animate-pulse">
        <div className="h-4 w-48 rounded bg-white/10 mb-3" />
        <div className="h-3 w-64 rounded bg-white/6" />
      </div>
    </div>
  );
}
