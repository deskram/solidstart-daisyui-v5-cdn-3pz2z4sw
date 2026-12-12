import AllCars from "~/components/AllCars";

export default function CarsPage() {
  return (
    <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header class="mb-6 border-b border-base-300 pb-5">
        <h1 class="text-3xl font-semibold tracking-tight">Cars</h1>
        <p class="mt-2 max-w-3xl text-sm leading-relaxed text-base-content/70">
          Browse the vehicle catalog. Each entry shows the engine or powertrain
          description, body and efficiency details, and an output class derived
          from the horsepower listed by the API.
        </p>
      </header>

      <AllCars />
    </main>
  );
}
