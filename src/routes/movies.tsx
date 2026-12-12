import AllMovies from "~/components/AllMovies";

export default function MoviesPage() {
  return (
    <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header class="mb-6 border-b border-base-300 pb-5">
        <h1 class="text-3xl font-semibold tracking-tight">Movies</h1>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-base-content/70">
          Browse film metadata from the catalog. Set a reference year to
          compare release years: earlier releases appear in red, and releases
          in that year or later appear in green. Each year also carries a text
          label so the comparison does not depend on color.
        </p>
      </header>

      <AllMovies />
    </main>
  );
}
