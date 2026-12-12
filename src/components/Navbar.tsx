import { A } from "@solidjs/router";
import { For } from "solid-js";

const links = [
  { href: "/cars", label: "Cars" },
  { href: "/food", label: "Food" },
  { href: "/news", label: "News" },
  { href: "/movies", label: "Movies" },
];

function closeMobileMenu() {
  const menu = document.getElementById("site-menu");

  if (menu instanceof HTMLDetailsElement) {
    menu.open = false;
  }
}

export default function Navbar() {
  return (
    <header class="sticky top-0 z-20 border-b border-base-300 bg-base-100">
      <nav
        class="navbar mx-auto min-h-14 w-full max-w-6xl px-4 sm:px-6"
        aria-label="Main navigation"
      >
        <div class="navbar-start">
          <A
            href="/"
            class="rounded-sm text-base font-semibold tracking-tight hover:underline hover:underline-offset-4"
          >
            CS 209 Catalog
          </A>
        </div>

        <div class="navbar-end gap-2">
          <ul class="menu menu-horizontal hidden gap-1 p-0 md:flex">
            <For each={links}>
              {(link) => (
                <li>
                  <A
                    href={link.href}
                    end
                    class="rounded-sm px-3 py-2 text-sm"
                    inactiveClass="hover:bg-base-200"
                    activeClass="bg-base-200 font-semibold"
                  >
                    {link.label}
                  </A>
                </li>
              )}
            </For>
          </ul>

          <details id="site-menu" class="dropdown dropdown-end md:hidden">
            <summary class="btn btn-ghost btn-sm" aria-label="Toggle navigation menu">
              Menu
            </summary>
            <ul class="dropdown-content menu z-30 mt-2 w-44 rounded-md border border-base-300 bg-base-100 p-1 shadow-sm">
              <For each={links}>
                {(link) => (
                  <li>
                    <A
                      href={link.href}
                      end
                      class="rounded-sm px-3 py-2 text-sm"
                      inactiveClass="hover:bg-base-200"
                      activeClass="bg-base-200 font-semibold"
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </A>
                  </li>
                )}
              </For>
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
