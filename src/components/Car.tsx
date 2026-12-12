import { Match, Switch } from "solid-js";
import type { CarRecord } from "~/lib/api";
import ItemImage from "./ItemImage";

function horsepower(content: string | null): number | null {
  const match = content?.match(/\((\d+)\s*Hp\)/i);

  if (!match) return null;

  const value = Number(match[1]);
  return Number.isFinite(value) ? value : null;
}

export default function Car(props: { car: CarRecord }) {
  const hp = () => horsepower(props.car.content);
  const name = () => props.car.name ?? "Unnamed vehicle";

  return (
    <article class="card flex h-full flex-col overflow-hidden rounded-md border border-base-300 bg-base-100">
      <ItemImage
        src={props.car.image}
        alt={`${name()} vehicle photo`}
        class="aspect-[16/10] w-full border-b border-base-300"
        fallback="Vehicle image unavailable"
      />

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div class="flex items-start justify-between gap-3">
          <h2 class="text-base font-semibold leading-snug">{name()}</h2>

          <Switch
            fallback={
              <span class="badge badge-outline badge-sm shrink-0">
                Output not listed
              </span>
            }
          >
            <Match when={(hp() ?? 0) >= 300}>
              <span class="badge badge-neutral badge-sm shrink-0">300+ hp</span>
            </Match>
            <Match when={(hp() ?? 0) >= 150}>
              <span class="badge badge-outline badge-sm shrink-0">150–299 hp</span>
            </Match>
            <Match when={hp() !== null}>
              <span class="badge badge-outline badge-sm shrink-0">Under 150 hp</span>
            </Match>
          </Switch>
        </div>

        <p class="text-sm leading-relaxed text-base-content/80">
          {props.car.content ?? "Powertrain details unavailable."}
        </p>

        <dl class="mt-auto border-t border-base-300 pt-3 text-xs">
          <dt class="font-medium text-base-content/60">Body and efficiency</dt>
          <dd class="mt-1 leading-relaxed text-base-content/80">
            {props.car.additional ?? props.car.wr ?? "Not listed"}
          </dd>
        </dl>
      </div>
    </article>
  );
}
