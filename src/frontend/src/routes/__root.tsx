import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootLayout,
  notFoundComponent: () => <p className="muted">Page not found.</p>,
});

function RootLayout() {
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="ipa">/aɪ piː eɪ/</span> trainer
        </Link>
        <a className="muted" href="/api/docs" target="_blank" rel="noreferrer">
          API docs
        </a>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
