import { memo } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "components/layout/Sidebar";
import { ThemeToggle } from "components/ui/ThemeToggle";

const AppShell = memo(function AppShell({ children }) {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="soft-ring absolute left-4 top-4 z-50 -translate-y-24 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition focus:translate-y-0 dark:bg-sky-500 dark:text-slate-950"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-[1680px] px-3 py-4 sm:px-4 sm:py-4 lg:px-6 xl:px-8 xl:py-5">
        <div className="grid gap-3 xl:items-start xl:gap-6 xl:grid-cols-[300px_minmax(0,1fr)]">
          <Sidebar />
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0 space-y-4 md:space-y-5 xl:space-y-5"
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.header
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5"
              initial={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.04, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="min-w-0 space-y-1">
                <p className="surface-label">Editorial content management dashboard</p>
                <h1 className="text-[1.35rem] font-bold tracking-[-0.05em] text-ink sm:text-[1.55rem]">
                  PostPilot
                </h1>
                <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
                  Draft, filter, and review posts with a modern editorial workflow.
                </p>
              </div>
              <ThemeToggle className="shrink-0" />
            </motion.header>
            <main id="main-content" className="space-y-5 md:space-y-6 xl:space-y-6">
              {children}
            </main>
          </motion.div>
        </div>
      </div>
    </div>
  );
});

export { AppShell };
