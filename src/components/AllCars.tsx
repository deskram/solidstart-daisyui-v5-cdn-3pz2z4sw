import {
  createMemo,
  createResource,
  createSignal,
  For,
  Match,
  onMount,
  Show,
  Switch,
} from "solid-js";
import {
  errorMessage,
  fetchRows,
  MAX_LIMIT,
  type CarRecord,
} from "~/lib/api";
import Car from "./Car";

export default function AllCars() {
  const [startInput, setStartInput] = createSignal("1");
  const [limitInput, setLimitInput] = createSignal("6");
  const [mounted, setMounted] = createSignal(false);

  // Fetch after hydration so the server and client render the same initial
  // loading state. createResource still handles cancelling stale requests.
  onMount(() => setMounted(true));

  const startValid = () => {
    const value = startInput().trim();
    return /^\d+$/.test(value) && Number(value) >= 1;
  };

  const limitValid = () => {
    const value = limitInput().trim();
    return (
      /^\d+$/.test(value) &&
      Number(value) >= 1 &&
      Number(value) <= MAX_LIMIT
    );
  };

  const queryValid = () => startValid() && limitValid();

  // A normalized key keeps equivalent inputs (for example "05") on the same
  // request, so Solid does not fetch twice for the same offset and limit.
  const queryKey = createMemo(() => {
    if (!mounted() || !queryValid()) return undefined;
    return `${Number(startInput()) - 1}/${Number(limitInput())}`;
  });

  const [cars, { refetch: refetchCars }] = createResource(queryKey, (key) => {
    const [offset, limit] = key.split("/").map(Number);
    return fetchRows<CarRecord>("car", { offset, limit });
  });

  const requestedRange = () => {
    const first = Number(startInput());
    return `${first}–${first + Number(limitInput()) - 1}`;
  };

  return (
    <section aria-labelledby="cars-results-heading">
      <h2 id="cars-results-heading" class="sr-only">
        Car results
      </h2>

      <fieldset class="rounded-md border border-base-300 bg-base-100 p-4 sm:p-5">
        <legend class="px-1 text-sm font-semibold">Display range</legend>

        <div class="mt-2 grid gap-4 sm:grid-cols-2">
          <div>
            <label for="cars-start" class="mb-1 block text-sm font-medium">
              Start Item
            </label>
            <input
              id="cars-start"
              type="number"
              min="1"
              step="1"
              inputmode="numeric"
              class="input input-bordered w-full"
              classList={{ "input-error": !startValid() }}
              value={startInput()}
              onInput={(event) => setStartInput(event.currentTarget.value)}
              aria-invalid={!startValid()}
              aria-describedby="cars-start-help"
            />
            <p id="cars-start-help" class="mt-1 text-xs text-base-content/60">
              One-based position of the first item.
            </p>
          </div>

          <div>
            <label for="cars-limit" class="mb-1 block text-sm font-medium">
              Number of Items
            </label>
            <input
              id="cars-limit"
              type="number"
              min="1"
              max={MAX_LIMIT}
              step="1"
              inputmode="numeric"
              class="input input-bordered w-full"
              classList={{ "input-error": !limitValid() }}
              value={limitInput()}
              onInput={(event) => setLimitInput(event.currentTarget.value)}
              aria-invalid={!limitValid()}
              aria-describedby="cars-limit-help"
            />
            <p id="cars-limit-help" class="mt-1 text-xs text-base-content/60">
              Whole number from 1 to {MAX_LIMIT}.
            </p>
          </div>
        </div>

        <p class="mt-3 text-xs text-base-content/60">
          Start Item 6 with 5 items requests{" "}
          <code class="font-mono">offset=5&amp;limit=5</code>.
        </p>
      </fieldset>

      <Switch>
        <Match when={!queryValid()}>
          <p
            class="mt-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            role="alert"
          >
            <Show
              when={!startValid()}
              fallback={`Number of Items must be a whole number from 1 to ${MAX_LIMIT}.`}
            >
              Start Item must be a whole number of 1 or greater.
            </Show>
          </p>
        </Match>

        <Match when={!mounted() || cars.loading}>
          <div
            class="mt-4 flex items-center gap-3 rounded-md border border-base-300 bg-base-100 p-6 text-sm text-base-content/70"
            role="status"
          >
            <span class="loading loading-spinner loading-sm" aria-hidden="true" />
            Loading cars…
          </div>
        </Match>

        <Match when={cars.error}>
          <div
            class="alert alert-error mt-4 flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            role="alert"
          >
            <div>
              <p class="font-medium">Cars could not be loaded.</p>
              <p class="text-sm">{errorMessage(cars.error)}</p>
            </div>
            <button
              type="button"
              class="btn btn-sm btn-neutral sm:ml-auto"
              onClick={() => refetchCars()}
            >
              Retry
            </button>
          </div>
        </Match>

        <Match when={(cars() ?? []).length === 0}>
          <div class="mt-4 rounded-md border border-base-300 bg-base-100 p-6">
            <p class="text-sm font-medium">No cars in this range.</p>
            <p class="mt-1 text-sm text-base-content/70">
              The requested offset may be past the end of the catalog. Try a
              smaller Start Item.
            </p>
          </div>
        </Match>

        <Match when={true}>
          <div class="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-base-content/70">
            <p>Requested items {requestedRange()}</p>
            <p>{cars()?.length ?? 0} returned</p>
          </div>

          <div class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <For each={cars()}>{(car) => <Car car={car} />}</For>
          </div>
        </Match>
      </Switch>
    </section>
  );
}
