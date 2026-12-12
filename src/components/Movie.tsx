import { Match, Show, Switch } from "solid-js";
import type { MovieRecord } from "~/lib/api";
import { formatCount, isValidYear } from "~/lib/format";
import ItemImage from "./ItemImage";

function YearComparison(props: {
  year: number | null;
  referenceYear: number | null;
}) {
  return (
    <Switch
      fallback={
        <span class="text-sm text-base-content/60">Year unavailable</span>
      }
    >
      <Match
        when={
          isValidYear(props.year) &&
          props.referenceYear !== null &&
          props.year < props.referenceYear
        }
      >
        <span class="text-sm font-semibold text-red-700">
          {props.year}{" "}
          <span class="font-normal">· before {props.referenceYear}</span>
        </span>
      </Match>
      <Match
        when={isValidYear(props.year) && props.referenceYear !== null}
      >
        <span class="text-sm font-semibold text-green-700">
          {props.year}{" "}
          <span class="font-normal">· on/after {props.referenceYear}</span>
        </span>
      </Match>
      <Match when={isValidYear(props.year)}>
        <span class="text-sm text-base-content/70">
          {props.year} <span class="font-normal">· comparison unavailable</span>
        </span>
      </Match>
    </Switch>
  );
}

export default function Movie(props: {
  movie: MovieRecord;
  referenceYear: number | null;
}) {
  const title = () => props.movie.title ?? "Untitled film";
  const rating = () => props.movie.rating;

  return (
    <article class="card flex h-full flex-col overflow-hidden rounded-md border border-base-300 bg-base-100">
      <ItemImage
        src={props.movie.image}
        alt={`${title()} poster`}
        class="aspect-[2/3] w-full border-b border-base-300"
        fallback="Poster unavailable"
      />

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div class="flex items-start justify-between gap-2">
          <h2 class="text-base font-semibold leading-snug">{title()}</h2>
          <Show when={props.movie.contentAge}>
            <span class="badge badge-outline badge-sm shrink-0">
              {props.movie.contentAge}
            </span>
          </Show>
        </div>

        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <YearComparison
            year={props.movie.year}
            referenceYear={props.referenceYear}
          />
          <Show when={props.movie.minutes !== null}>
            <span class="text-sm text-base-content/70">
              {props.movie.minutes} min
            </span>
          </Show>
          <Show when={rating() !== null}>
            <span class="text-sm text-base-content/70">
              Rating {rating()?.toFixed(1)}
            </span>
          </Show>
        </div>

        <p class="line-clamp-3 text-sm leading-relaxed text-base-content/80">
          {props.movie.description ?? "Description unavailable."}
        </p>

        <div class="mt-auto flex flex-wrap items-center gap-2">
          <Show when={props.movie.language}>
            <span class="badge badge-ghost badge-sm">{props.movie.language}</span>
          </Show>
          <Show when={props.movie.votes !== null}>
            <span class="text-xs text-base-content/60">
              {formatCount(props.movie.votes)} votes
            </span>
          </Show>
        </div>

        <Show when={props.movie.url}>
          <a
            href={props.movie.url!}
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm font-medium underline underline-offset-4"
          >
            View on IMDb
          </a>
        </Show>
      </div>
    </article>
  );
}
