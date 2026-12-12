# CS 209 Catalog

A read-only SolidStart application for the CS 209 course project. It browses four
Supabase collections — cars, food, news, and movies — with server-side offset and
limit controls, explicit loading/error/empty states, and conditional rendering built
with SolidJS `<Switch>` and `<Match>`.

The design is deliberately restrained: white surfaces, light gray borders, charcoal
text, modest radii, and flat cards. Red and green are reserved for the movie year
comparison and validation feedback.

## Technologies

- SolidStart 1.1 / SolidJS 1.9
- TypeScript and TSX
- Tailwind CSS v4 (`@tailwindcss/browser` CDN build from the starter project)
- DaisyUI v5 (CDN styles from the starter project)
- Supabase REST API
- Vinxi dev/build tooling

No React, Next.js, Vue, Angular, Bootstrap, or additional component library is used.

## Run locally

Requires Node.js 18 or newer (Node 22 was used for verification).

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The root route redirects to `/cars`.

Production checks:

```bash
npm run typecheck
npm run build
npm start
```

`npm start` serves the built application on port 3000 by default.

## Routes

| Route      | Page             | Collection component | Item component |
| ---------- | ---------------- | -------------------- | -------------- |
| `/cars`    | `routes/cars.tsx`   | `AllCars.tsx`     | `Car.tsx`      |
| `/food`    | `routes/food.tsx`   | `AllFood.tsx`     | `Food.tsx`     |
| `/news`    | `routes/news.tsx`   | `AllNews.tsx`     | `News.tsx`     |
| `/movies`  | `routes/movies.tsx` | `AllMovies.tsx`   | `Movie.tsx`    |

`/` redirects to `/cars`; unknown paths render the styled 404 page.

## Project structure

```text
src/
  app.tsx                 Shared layout, router, page Suspense, navbar, footer
  app.css                 Base styles and neutral theme overrides
  entry-server.tsx        HTML shell, CDN styles/scripts, page metadata
  components/
    Navbar.tsx            Desktop menu and mobile dropdown; active-page state
    Footer.tsx
    AllCars.tsx           Fetch, offset/limit controls, states, <For>
    Car.tsx               Car card and horsepower <Switch>
    AllFood.tsx
    Food.tsx              Food card and price-band <Switch>
    AllNews.tsx
    News.tsx              Editorial article row and summary <Switch>
    AllMovies.tsx         Also owns the Reference Year input
    Movie.tsx             Poster card and red/green year <Switch>
    ItemImage.tsx         Fixed-ratio image with missing/broken-image fallback
  lib/
    api.ts                Record interfaces and typed REST fetcher
    format.ts             Price/date/number formatting and year validation
  routes/
    index.tsx             Redirect to /cars
    cars.tsx  food.tsx  news.tsx  movies.tsx
    [...404].tsx
```

## API integration

All data comes from the course Supabase project at
`https://apiqsasmstiryuwcyemk.supabase.co/rest/v1/`:

```text
car    food    news    movie
```

Requests are HTTP GET and always include the publishable course key:

```http
apikey: sb_publishable_7hlyHenDUcmecwApd4hjFg_E3UhudBj
```

Only this publishable key is used. There is no service-role key, no write request,
and no authentication flow. The application is read-only.

The record interfaces in `src/lib/api.ts` were defined only after inspecting the real
JSON responses. No fields or records are invented. The data used includes:

- **Cars** — `id`, `name`, `content`, `additional`, `image`, `wr`
- **Food** — `id`, `name`, `company`, `link`, `price`, `image`
- **News** — `id`, `date` (`d/m/yyyy`), `title`, `brief`, `image`, `url`, `publisher`
- **Movies** — `id`, `url`, `title`, `type`, `description`, `image`,
  `contentAge`, `year`, `language`, `budget`, `gross`, `minutes`, `rating`, `votes`

The car dataset does not contain separate manufacturer, model, year, or price
columns. The UI therefore shows the real `name`, powertrain `content`, and
`additional`/`wr` details instead of fabricating those values. The `name` field
contains the brand/model text supplied by the database.

### Error handling

`fetchRows` rejects network failures, non-OK responses, unreadable JSON, and
responses that are not arrays of objects. Every collection handles:

- loading (spinner and status text)
- failed requests (message plus Retry button)
- empty result ranges
- invalid input (accessible inline message, no request)
- missing nullable fields (fallbacks in item components)
- broken or tiny image responses (readable image fallback)

## Offset and limit

Each collection has two number inputs above the results:

- **Start Item** — one-based position of the first displayed item
- **Number of Items** — requested page size (1–50)

The UI converts one-based start to zero-based offset at request time:

```text
Start Item: 6        →  offset=5
Number of Items: 5   →  limit=5
GET .../car?select=*&order=id.asc&offset=5&limit=5
```

Both parameters are sent to Supabase, so the browser never downloads the whole
collection. `order=id.asc` provides deterministic ordering using the verified
primary key.

Implementation notes:

- `createSignal` holds both raw input strings.
- Validation rejects empty, negative, fractional, and out-of-range values.
- A normalized `createMemo` key (`offset/limit`) drives `createResource`, so
  equivalent inputs such as `06` and `6` do not issue another request.
- Invalid input pauses fetching and leaves the last successful results hidden
  behind a clear validation message.
- `createResource` is keyed by the normalized query, so a slower older response
  cannot replace a newer offset/limit result.
- The movie Reference Year input does **not** refetch; it only changes year styling.

## Switch and Match

`<Switch>` / `<Match>` are used explicitly and visibly in all eight required
components:

- **Collections** — each one uses a `Switch` for validation, loading, error,
  empty, and results states.
- **Car** — horsepower parsed from `content` selects `300+ hp`, `150–299 hp`,
  `Under 150 hp`, or `Output not listed`.
- **Food** — the verified `price` selects `Under $10`, `$10–$49.99`,
  `$50 and over`, or `Price not listed`.
- **News** — the presence of a non-empty `brief` selects the summary or a
  “No summary” fallback.
- **Movie** — `YearComparison` renders:
  - red year with `· before {reference}` when the release year is earlier
  - green year with `· on/after {reference}` when it is equal or later
  - neutral `comparison unavailable` when no valid reference year is entered
  - neutral `Year unavailable` when the movie year is missing/invalid

The movies page also shows a visible legend and repeats the comparison in words,
so the state is understandable without relying on color alone. The Reference Year
input defaults to 2000 and accepts 1888–2100.

## Course requirement coverage

| Requirement | Implementation |
| --- | --- |
| Four routes and eight named components | Exact filenames/capitalization under `src/routes` and `src/components` |
| Collections fetch their own data | Each `All*` component calls `fetchRows` for its table |
| `<For>` rendering | Used in all four collection components |
| Shared navigation | `Navbar.tsx`, SolidStart `<A>`, active state, mobile dropdown |
| Supabase GET + key | `src/lib/api.ts`; publishable key only |
| Read-only | GET requests only; no mutations |
| Offset/limit controls | Server-side `offset`/`limit`, one-based UI, validation |
| `createSignal` / `createResource` | Used in every collection |
| Duplicate/stale request protection | Normalized key and keyed resource |
| `<Switch>` / `<Match>` | All collections and all item components |
| Movie reference year | Visible input and red/green/neutral year styling |
| DaisyUI usage | Navbar, menu, card, input, fieldset, button, alert, loading, badge |
| Responsive/a11y | Labels, focus outlines, semantic elements, alt text, mobile layout |
| Neutral design | Flat white/gray/charcoal UI; no gradients or decorative effects |

## StackBlitz

The project includes `.stackblitzrc`, which runs the production path on project
startup:

```text
npm run stackblitz   # npm run build && vinxi start
```

This avoids Vinxi's development-only random HMR port, which StackBlitz can mistake
for the application port. The built server listens on `PORT` when StackBlitz
provides one, otherwise on port 3000.

1. Import the repository into StackBlitz (or reload an already-open project).
2. Let StackBlitz install dependencies and finish the build.
3. Open the preview at the port printed in the terminal (usually 3000).
4. If an old preview still points at a random five-digit port, switch it to 3000.

For development in StackBlitz, `npm run dev` also works, but the preview must be
opened on the app port printed in the terminal, not on Vinxi's HMR port.

Tailwind CSS and DaisyUI are loaded from CDNs in `src/entry-server.tsx`, exactly as
in the starter, so there is no separate Tailwind build step for StackBlitz.
The Supabase endpoint sends permissive CORS headers and the API key is sent as a
custom `apikey` header, which was verified from the browser.

## Verified limitations

- Only the fields returned by Supabase are shown; car manufacturer/model/year/price
  are not separate columns, so they are not displayed as such.
- Some remote image URLs supplied by the API are dead (for example, a news
  thumbnail returned a 1×1 placeholder with HTTP 404). `ItemImage` detects missing
  images, failed loads, and tiny placeholder responses, then shows a text fallback.
- Data is fetched after hydration so the server-rendered loading state and the
  client-rendered state match. A brief loading state is expected on first paint.
- CDN access is required for Tailwind CSS and DaisyUI at runtime, matching the
  provided starter configuration.
- The collection is read-only and has no search, filtering, or sorting controls
  beyond the required range inputs and movie reference year.

## Validation performed

Executed successfully during development:

```bash
npm run typecheck   # no TypeScript errors
npm run build       # client, SSR, and Nitro server builds completed
```

Browser verification against the running app covered all four routes, navbar and
mobile menu, API key header, offset/limit request parameters on every page,
invalid and duplicate input handling, empty/error/retry states, stale-response
protection, image fallbacks, movie red/green year states, and horizontal overflow
at 390 px and 1280 px. No application console or uncaught page errors remained.
