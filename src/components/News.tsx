import { Match, Show, Switch } from "solid-js";
import type { NewsRecord } from "~/lib/api";
import { formatNewsDate, parseNewsDate } from "~/lib/format";
import ItemImage from "./ItemImage";

export default function News(props: { article: NewsRecord }) {
  const title = () => props.article.title ?? "Untitled article";
  const published = () => parseNewsDate(props.article.date);

  return (
    <article class="grid gap-4 border-b border-base-300 py-6 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[200px_minmax(0,1fr)]">
      <ItemImage
        src={props.article.image}
        alt={`${title()} article image`}
        class="aspect-[16/9] w-full rounded-sm border border-base-300 sm:h-[112px] sm:w-[200px]"
        fallback="Article image unavailable"
      />

      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-base-content/70">
          <span class="font-medium text-base-content/80">
            {props.article.publisher ?? "Source unavailable"}
          </span>
          <span aria-hidden="true">·</span>
          <time datetime={published()?.toISOString().slice(0, 10)}>
            {formatNewsDate(props.article.date)}
          </time>
        </div>

        <h2 class="mt-2 text-lg font-semibold leading-snug">
          <Show when={props.article.url} fallback={<span>{title()}</span>}>
            <a
              href={props.article.url!}
              target="_blank"
              rel="noopener noreferrer"
              class="hover:underline hover:underline-offset-4"
            >
              {title()}
            </a>
          </Show>
        </h2>

        <Switch
          fallback={
            <p class="mt-2 text-sm text-base-content/60">
              No summary was provided for this article.
            </p>
          }
        >
          <Match when={props.article.brief?.trim()}>
            <p class="mt-2 text-sm leading-relaxed text-base-content/80">
              {props.article.brief}
            </p>
          </Match>
        </Switch>

        <Show when={props.article.url}>
          <a
            href={props.article.url!}
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-block text-sm font-medium underline underline-offset-4"
          >
            Read full article
          </a>
        </Show>
      </div>
    </article>
  );
}
