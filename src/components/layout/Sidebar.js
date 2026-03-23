import { memo } from "react";
import { motion } from "framer-motion";
import {
  FiBarChart2,
  FiCompass,
  FiHome,
  FiLayers,
  FiZap,
} from "react-icons/fi";
import { Card } from "components/ui/Card";

const navigationItems = [
  { href: "#overview", label: "Overview", icon: FiHome },
  { href: "#workflow", label: "Workflow", icon: FiLayers },
  { href: "#library", label: "Library", icon: FiCompass },
  { href: "#analytics", label: "Analytics", icon: FiBarChart2 },
];

const Sidebar = memo(function Sidebar() {
  return (
    <Card
      as="aside"
      className="order-2 overflow-hidden p-0 xl:order-none xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)]"
    >
      <div className="relative overflow-hidden border-b border-stroke/60 bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-300 p-6 text-slate-950 dark:from-slate-950 dark:via-sky-950 dark:to-slate-900 dark:text-slate-100 sm:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_26%)] opacity-80 dark:bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_28%)]" />
        <div className="flex items-start justify-between gap-4">
          <div className="relative space-y-3">
            <p className="surface-label text-slate-900/70 dark:text-slate-300/80">
              PostPilot
            </p>
            <p className="max-w-[11rem] text-[1.9rem] font-bold tracking-[-0.05em]">
              Editorial workspace
            </p>
            <p className="max-w-xs text-[15px] leading-6 text-slate-900/80 dark:text-slate-200/80">
              Manage editorial workflows in one focused workspace.
            </p>
          </div>
          <span className="relative inline-flex rounded-[22px] border border-white/30 bg-white/35 p-3.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.4)] dark:border-white/10 dark:bg-white/10 dark:text-sky-100">
            <FiZap className="h-5 w-5" />
          </span>
        </div>
      </div>

      <div className="flex h-full flex-col justify-between gap-8 p-4 sm:p-5">
        <nav aria-label="Dashboard sections" className="grid gap-2">
          {navigationItems.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              className="soft-ring flex items-center gap-3 rounded-[22px] border border-transparent px-4 py-3 text-sm font-semibold text-muted transition duration-theme ease-theme hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/80 hover:text-ink dark:hover:border-white/8 dark:hover:bg-white/[0.06] dark:hover:text-white"
              href={href}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 4 }}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-panel-elevated text-muted dark:bg-white/[0.04]">
                <Icon className="h-4 w-4" />
              </span>
              <span>{label}</span>
            </motion.a>
          ))}
        </nav>

        <div className="space-y-3">
          <div className="rounded-[24px] border border-stroke/70 bg-panel-elevated/90 p-4 text-sm text-muted">
            Theme preference is saved locally.
          </div>
        </div>
      </div>
    </Card>
  );
});

export { Sidebar };
