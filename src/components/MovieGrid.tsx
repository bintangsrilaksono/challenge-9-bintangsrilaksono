import MovieCard from "./MovieCard";
import { Movie } from "@/lib/movies";

export default function MovieGrid({
  title,
  items,
  id,
}: {
  title: string;
  items: Movie[];
  id?: string;
}) {
  return (
    <section id={id} className="mt-8 md:mt-12">
      <h2 className="text-2xl md:text-[28px] font-semibold mb-4 tracking-tight">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
        {items.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
