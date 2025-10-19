import MovieCard from "./MovieCard";
import { Movie } from "@/lib/movies";

export default function HorizontalRail({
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
      <div className="-mx-4 px-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
        <ul className="flex gap-4 md:gap-6">
          {items.map((m) => (
            <li
              key={m.id}
              className="snap-start shrink-0 w-[164px] md:w-[200px]"
            >
              <MovieCard movie={m} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
