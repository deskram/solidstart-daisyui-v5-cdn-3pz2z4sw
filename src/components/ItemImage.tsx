import { createSignal, Show } from "solid-js";

interface ItemImageProps {
  src?: string | null;
  alt: string;
  class?: string;
  fallback?: string;
}

/** Fixed-ratio image area with a readable fallback for missing/broken images. */
export default function ItemImage(props: ItemImageProps) {
  const [failed, setFailed] = createSignal(false);

  return (
    <div
      class={`flex items-center justify-center overflow-hidden bg-base-200 ${
        props.class ?? ""
      }`}
    >
      <Show
        when={props.src && !failed()}
        fallback={
          <span class="px-4 text-center text-xs text-base-content/60">
            {props.fallback ?? "Image unavailable"}
          </span>
        }
      >
        <img
          src={props.src!}
          alt={props.alt}
          loading="lazy"
          class="h-full w-full object-cover"
          onError={() => setFailed(true)}
          onLoad={(event) => {
            // Some dead source URLs return a 1x1 placeholder instead of a
            // network error; treat that as unavailable rather than stretching it.
            const image = event.currentTarget;
            if (image.naturalWidth < 8 || image.naturalHeight < 8) {
              setFailed(true);
            }
          }}
        />
      </Show>
    </div>
  );
}
