// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";
import { _light } from "~/themes";

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en" data-theme={_light}>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta
            name="description"
            content="CS 209 catalog application for browsing cars, food, news, and movies from the course Supabase API."
          />
          <title>CS 209 Catalog</title>

          <link
            href="https://cdn.jsdelivr.net/npm/daisyui@5"
            rel="stylesheet"
            type="text/css"
          />
          <link
            href="https://cdn.jsdelivr.net/npm/daisyui@5/themes.css"
            rel="stylesheet"
            type="text/css"
          />
          <link
            href="https://cdn.jsdelivr.net/npm/daisyui@5/colors/properties.css"
            rel="stylesheet"
            type="text/css"
          />
          <link
            href="https://cdn.jsdelivr.net/npm/daisyui@5/colors/properties-extended.css"
            rel="stylesheet"
            type="text/css"
          />
          <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

          {assets}
        </head>

        <body class="bg-base-100 text-base-content">
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));
