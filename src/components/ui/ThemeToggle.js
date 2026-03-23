import { memo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { cn } from "lib/cn";
import { useTheme } from "providers/ThemeProvider";

const ThemeToggle = memo(function ThemeToggle({ className }) {
  const { isDarkMode, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const Icon = isDarkMode ? FiSun : FiMoon;

  return (
    <motion.button
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDarkMode}
      className={cn(
        "soft-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-panel/92 text-ink shadow-[0_18px_40px_-28px_rgba(15,23,42,0.32)] transition duration-theme ease-theme hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-white dark:border-white/8 dark:bg-panel-elevated/85 dark:hover:border-cyan-400/30 dark:hover:bg-panel-elevated",
        className
      )}
      onClick={toggleTheme}
      title={isDarkMode ? "Light mode" : "Dark mode"}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      type="button"
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isDarkMode ? "sun" : "moon"}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          className="inline-flex items-center justify-center"
          exit={{ opacity: 0, rotate: isDarkMode ? 22 : -22, scale: 0.82 }}
          initial={{ opacity: 0, rotate: isDarkMode ? -22 : 22, scale: 0.82 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
});

export { ThemeToggle };
