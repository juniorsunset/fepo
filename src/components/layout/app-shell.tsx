import { Suspense } from "react";
import { Brand } from "@/components/layout/brand";
import { NavLinks, NavLinksFallback } from "@/components/layout/nav-links";
import { RightRail } from "@/components/layout/right-rail";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-paper text-ink">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
      >
        İçeriğe geç
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-card/95 px-4 py-3 backdrop-blur md:hidden">
        <Brand compact />
      </header>

      <div className="mx-auto flex w-full max-w-6xl gap-6 px-0 md:px-6">
        <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col py-6 md:flex">
          <div className="px-3">
            <Brand />
          </div>
          <nav className="mt-8" aria-label="Ana menü">
            <Suspense fallback={<NavLinksFallback variant="sidebar" />}>
              <NavLinks variant="sidebar" />
            </Suspense>
          </nav>
          <p className="mt-auto px-3 text-xs leading-5 text-muted">
            Kulüp haberleri ve taraftar sohbeti, dağınık akışlar yerine tek yerde.
          </p>
        </aside>

        <main
          id="icerik"
          className="min-h-dvh w-full max-w-[680px] flex-1 border-line bg-card pb-20 md:my-6 md:min-h-[calc(100dvh-3rem)] md:rounded-2xl md:border md:pb-0"
        >
          {children}
        </main>

        <aside className="sticky top-6 hidden h-[calc(100dvh-3rem)] w-72 shrink-0 overflow-y-auto py-0 lg:block">
          <RightRail />
        </aside>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card md:hidden"
        aria-label="Mobil menü"
      >
        <Suspense fallback={<NavLinksFallback variant="bottom" />}>
          <NavLinks variant="bottom" />
        </Suspense>
      </nav>
    </div>
  );
}
