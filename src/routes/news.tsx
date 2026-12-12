import AllNews from "~/components/AllNews";

export default function NewsPage() {
  return (
    <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header class="mb-6 border-b border-base-300 pb-5">
        <h1 class="text-3xl font-semibold tracking-tight">News</h1>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-base-content/70">
          Articles from the course news feed, shown with their publisher,
          publication date, summary, and a link to the full story.
        </p>
      </header>

      <AllNews />
    </main>
  );
}
