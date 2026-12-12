import { A } from "@solidjs/router";

export default function NotFound() {
  return (
    <main class="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <h1 class="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p class="mt-3 text-sm text-base-content/70">
        The page you requested does not exist in this catalog.
      </p>
      <A href="/cars" class="btn btn-outline btn-sm mt-6">
        Go to Cars
      </A>
    </main>
  );
}
