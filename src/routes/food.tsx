import AllFood from "~/components/AllFood";

export default function FoodPage() {
  return (
    <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header class="mb-6 border-b border-base-300 pb-5">
        <h1 class="text-3xl font-semibold tracking-tight">Food</h1>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-base-content/70">
          Browse food products returned by the API, including the vendor,
          listed price, and a link to the original product listing.
        </p>
      </header>

      <AllFood />
    </main>
  );
}
