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
  type MovieRecord,
} from "~/lib/api";
import { isValidYear } from "~/lib/format";
import Movie from "./Movie";

export default function AllMovies() {
  const [startInput, setStartInput] = createSignal("1");
  const [limitInput, setLimitInput] = createSignal("6");
  const [referenceInput, setReferenceInput] = createSignal("2000");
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

  const referenceValid = () => {
    const value = referenceInput().trim();
    return /^\d{4}$/.test(value) && isValidYear(Number(value));
  };

  const queryValid = () => startValid() && limitValid();

  // Normalized key: equivalent input values share one request.
  const queryKey = createMemo(() => {
    if (!mounted() || !queryValid()) return undefined;
    return `${Number(startInput()) - 1}/${Number(limitInput())}`;
  });

  const [movies, { refetch: refetchMovies }] = createResource(queryKey, (key) => {
    const [offset, limit] = key.split("/").map(Number);
    return fetchRows<MovieRecord>("movie", { offset, limit });
  });

  const referenceYear = createMemo(() =>
    referenceValid() ? Number(referenceInput()) : null,
  );

  const requestedRange = () => {
    const first = Number(startInput());
    return `${first}–${first + Number(limitInput()) - 1}`;
  };

  return (
    <section aria-labelledby="movies-results-heading">
      <h2 id="movies-results-heading" class="sr-only">
        Movie results
      </h2>

      <fieldset class="rounded-md border border-base-300 bg-base-100 p-4 sm:p-5">
        <legend class="px-1 text-sm font-semibold">Display and comparison</legend>

        <div class="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label for="movies-start" class="mb-1 block text-sm font-medium">
              Start Item
            </label>
            <input
              id="movies-start"
              type="number"
              min="1"
              step="1"
              inputmode="numeric"
              class="input input-bordered w-full"
              classList={{ "input-error": !startValid() }}
              value={startInput()}
              onInput={(event) => setStartInput(event.currentTarget.value)}
              aria-invalid={!startValid()}
              aria-describedby="movies-start-help"
            />
            <p id="movies-start-help" class="mt-1 text-xs text-base-content/60">
              One-based position of the first item.
            </p>
          </div>

          <div>
            <label for="movies-limit" class="mb-1 block text-sm font-medium">
              Number of Items
            </label>
            <input
              id="movies-limit"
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
              aria-describedby="movies-limit-help"
            />
            <p id="movies-limit-help" class="mt-1 text-xs text-base-content/60">
              Whole number from 1 to {MAX_LIMIT}.
            </p>
          </div>

          <div>
            <label
              for="movies-reference"
              class="mb-1 block text-sm font-medium"
            >
              Reference Year
            </label>
            <input
              id="movies-reference"
              type="number"
              min="1888"
              max="2100"
              step="1"
              inputmode="numeric"
              class="input input-bordered w-full"
              classList={{ "input-error": !referenceValid() }}
              value={referenceInput()}
              onInput={(event) => setReferenceInput(event.currentTarget.value)}
              aria-invalid={!referenceValid()}
              aria-describedby="movies-reference-help"
            />
            <p id="movies-reference-help" class="mt-1 text-xs text-base-content/60">
              Changes year styling only; it does not filter results.
            </p>
          </div>
        </div>

        <p class="mt-3 text-xs text-base-content/60">
          Start Item 6 with 5 items requests{" "}
          <code class="font-mono">offset=5&amp;limit=5</code>.
        </p>

        <Show when={!referenceValid()}>
          <p class="mt-2 text-sm text-red-700" role="alert">
            Reference Year must be a whole year from 1888 to 2100.
          </p>
        </Show>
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

        <Match when={!mounted() || movies.loading}>
          <div
            class="mt-4 flex items-center gap-3 rounded-md border border-base-300 bg-base-100 p-6 text-sm text-base-content/70"
            role="status"
          >
            <span class="loading loading-spinner loading-sm" aria-hidden="true" />
            Loading movies…
          </div>
        </Match>

        <Match when={movies.error}>
          <div
            class="alert alert-error mt-4 flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            role="alert"
          >
            <div>
              <p class="font-medium">Movies could not be loaded.</p>
              <p class="text-sm">{errorMessage(movies.error)}</p>
            </div>
            <button
              type="button"
              class="btn btn-sm btn-neutral sm:ml-auto"
              onClick={() => refetchMovies()}
            >
              Retry
            </button>
          </div>
        </Match>

        <Match when={(movies() ?? []).length === 0}>
          <div class="mt-4 rounded-md border border-base-300 bg-base-100 p-6">
            <p class="text-sm font-medium">No movies in this range.</p>
            <p class="mt-1 text-sm text-base-content/70">
              The requested offset may be past the end of the catalog. Try a
              smaller Start Item.
            </p>
          </div>
        </Match>

        <Match when={true}>
          <div class="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-base-content/70">
            <p>Requested items {requestedRange()}</p>
            <p>{movies()?.length ?? 0} returned</p>
          </div>

          <Show when={referenceYear() !== null}>
            <p class="mt-1 text-sm text-base-content/70">
              Comparing with {referenceYear()}:{" "}
              <span class="font-medium text-red-700">before</span> is red,{" "}
              <span class="font-medium text-green-700">on or after</span> is
              green. Each year repeats the comparison in words.
            </p>
          </Show>

          <div class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <For each={movies()}>
              {(movie) => (
                <Movie movie={movie} referenceYear={referenceYear()} />
              )}
            </For>
          </div>
        </Match>
      </Switch>
    </section>
  );
}
