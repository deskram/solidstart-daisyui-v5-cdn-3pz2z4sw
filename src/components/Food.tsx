import { Match, Show, Switch } from "solid-js";
import type { FoodRecord } from "~/lib/api";
import { formatPrice } from "~/lib/format";
import ItemImage from "./ItemImage";

export default function Food(props: { food: FoodRecord }) {
  const name = () => props.food.name ?? "Unnamed food item";
  const company = () => props.food.company ?? "Vendor not listed";

  return (
    <article class="card flex h-full flex-col overflow-hidden rounded-md border border-base-300 bg-base-100">
      <ItemImage
        src={props.food.image}
        alt={`${name()} product photo`}
        class="aspect-square w-full border-b border-base-300"
        fallback="Product image unavailable"
      />

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h2 class="text-base font-semibold leading-snug">{name()}</h2>
          <p class="mt-1 text-xs text-base-content/70">{company()}</p>
        </div>

        <div class="mt-auto flex flex-wrap items-center justify-between gap-2">
          <p class="text-lg font-semibold">{formatPrice(props.food.price)}</p>

          <Switch
            fallback={
              <span class="badge badge-outline badge-sm">Price not listed</span>
            }
          >
            <Match
              when={
                props.food.price !== null && (props.food.price ?? 0) < 10
              }
            >
              <span class="badge badge-outline badge-sm">Under $10</span>
            </Match>
            <Match
              when={
                props.food.price !== null && (props.food.price ?? 0) < 50
              }
            >
              <span class="badge badge-outline badge-sm">$10–$49.99</span>
            </Match>
            <Match when={props.food.price !== null}>
              <span class="badge badge-outline badge-sm">$50 and over</span>
            </Match>
          </Switch>
        </div>

        <Show
          when={props.food.link}
          fallback={
            <p class="text-xs text-base-content/60">Listing link unavailable.</p>
          }
        >
          <a
            href={props.food.link!}
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline btn-sm"
          >
            View listing
          </a>
        </Show>
      </div>
    </article>
  );
}
