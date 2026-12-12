import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import "./app.css";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";

export default function App() {
  return (
    <Router
      root={(props) => (
        <div class="flex min-h-screen flex-col bg-base-100 text-base-content">
          <Navbar />
          <div class="flex-1">
            <Suspense
              fallback={
                <div
                  class="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-10 text-sm text-base-content/70 sm:px-6"
                  role="status"
                >
                  <span class="loading loading-spinner loading-sm" aria-hidden="true" />
                  Loading page…
                </div>
              }
            >
              {props.children}
            </Suspense>
          </div>
          <Footer />
        </div>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
