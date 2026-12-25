import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router";
import { Header } from "@/components/Header";
import { CommandPalette } from "@/components/CommandPalette";
import { Home } from "@/pages/Home";
import { useT } from "@/lib/i18n";

const ItemPage = lazy(() => import("@/pages/ItemPage"));
const LicensesPage = lazy(() => import("@/pages/LicensesPage"));

export default function App() {
  const { t } = useT();
  return (
    <div className="relative min-h-full flex flex-col">
      <div className="ambient-canvas" aria-hidden="true" />
      <div className="ambient-grid" aria-hidden="true" />
      <CommandPalette />
      <Header />
      <main className="relative flex-1">
        <Suspense
          fallback={
            <div className="grid place-items-center py-28 text-sm text-[var(--color-mute)] font-mono">
              {t.loadingGallery}
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/item/:id" element={<ItemPage />} />
            <Route path="/licenses" element={<LicensesPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="relative border-t border-[var(--color-line)] bg-[var(--color-footer-bg)] px-4 sm:px-6 py-8 text-[12.5px] text-[var(--color-mute)]">
        <div className="mx-auto max-w-[1340px] flex flex-wrap gap-x-8 gap-y-2.5 items-center justify-between">
          <p>
            <span className="display text-[16px] text-[var(--color-ink)] mr-2">{t.brand}</span>
            {t.footerLead}
          </p>
          <p className="flex items-center gap-4">
            <span>{t.footerRight}</span>
            <Link to="/licenses" className="text-[var(--color-accent)] hover:underline underline-offset-4">
              {t.navLicenses} →
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
