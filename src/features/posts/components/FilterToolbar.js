import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiSearch, FiSliders, FiX } from "react-icons/fi";
import { Button } from "components/ui/Button";
import { Card } from "components/ui/Card";
import { Input, Select } from "components/ui/Field";
import { SORT_OPTIONS } from "utils/mockPosts";

const SEARCH_DEBOUNCE_MS = 180;

const FilterToolbar = memo(function FilterToolbar({
  activeCategory,
  categories,
  hasActiveFilters,
  onCategoryChange,
  onReset,
  onSearchChange,
  onSortChange,
  resultSummary,
  searchQuery,
  sortBy,
}) {
  const searchId = useId();
  const categoryId = useId();
  const sortId = useId();
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  useEffect(() => {
    if (searchQuery !== localSearchQuery) {
      setLocalSearchQuery(searchQuery);
    }
  }, [localSearchQuery, searchQuery]);

  useEffect(() => {
    if (localSearchQuery === searchQuery) return undefined;

    const timeoutId = window.setTimeout(() => {
      onSearchChange(localSearchQuery);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [localSearchQuery, onSearchChange, searchQuery]);

  const hasSearchValue = localSearchQuery.trim().length > 0;
  const isSearchPending = localSearchQuery !== searchQuery;

  const handleClearSearch = useCallback(() => {
    setLocalSearchQuery("");
    onSearchChange("");
  }, [onSearchChange]);

  const handleReset = useCallback(() => {
    setLocalSearchQuery("");
    onReset();
  }, [onReset]);

  const handleSearchKeyDown = useCallback(
    (event) => {
      if (event.key === "Escape" && hasSearchValue) {
        event.preventDefault();
        handleClearSearch();
      }
    },
    [handleClearSearch, hasSearchValue]
  );

  const searchStatusLabel = useMemo(() => {
    if (isSearchPending) return "Updating results";
    if (hasSearchValue) return "Search is active";
    return "Search the editorial queue";
  }, [hasSearchValue, isSearchPending]);

  return (
    <Card
      className="relative overflow-hidden border-none bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-300 px-4 py-5 text-slate-950 shadow-soft dark:from-slate-950 dark:via-sky-950 dark:to-slate-900 dark:text-slate-100 sm:px-5 sm:py-6 lg:px-6 lg:py-6"
      id="overview"
    >
      <div className="dashboard-grid absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.32),transparent_24%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_26%)]" />
      <div className="relative space-y-5 lg:space-y-6">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl space-y-3"
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex rounded-full border border-white/35 bg-white/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-900/70 backdrop-blur-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
            PostPilot workspace
          </div>
          <div className="space-y-2">
            <h2 className="max-w-2xl text-[1.85rem] font-bold leading-[0.98] tracking-[-0.05em] text-slate-950 sm:text-[2.35rem] xl:text-[2.75rem] dark:text-slate-100">
              PostPilot keeps your editorial queue clear, searchable, and ready to ship.
            </h2>
            <p className="max-w-xl text-sm text-slate-900/78 dark:text-slate-300 sm:text-[15px]">
              Fast search, focused layout, and lightweight workflow controls.
            </p>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-3 rounded-[24px] border border-white/35 bg-white/18 p-3 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] xl:grid-cols-[minmax(0,1.7fr)_repeat(2,minmax(160px,0.78fr))_auto]"
          initial={{ opacity: 0, y: 16 }}
          transition={{ delay: 0.04, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <label
                className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-900 dark:text-slate-300"
                htmlFor={searchId}
              >
                Search
              </label>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-900/60 dark:text-slate-300">
                {searchStatusLabel}
              </span>
            </div>
            <div className="relative">
              <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700/70 dark:text-slate-300/70" />
              <Input
                className="border-white/40 bg-white/85 pl-11 pr-12 text-slate-950 placeholder:text-slate-700/70 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100 dark:placeholder:text-slate-400"
                id={searchId}
                onChange={(event) => setLocalSearchQuery(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search posts, authors, or tags"
                type="search"
                value={localSearchQuery}
              />
              <AnimatePresence initial={false}>
                {hasSearchValue ? (
                  <motion.button
                    key="clear-search"
                    animate={{ opacity: 1, scale: 1 }}
                    aria-label="Clear search"
                    className="soft-ring absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/55 bg-white/88 text-slate-700 transition duration-theme ease-theme hover:border-cyan-200 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-200 dark:hover:border-cyan-400/30 dark:hover:text-white"
                    exit={{ opacity: 0, scale: 0.92 }}
                    initial={{ opacity: 0, scale: 0.92 }}
                    onClick={handleClearSearch}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    type="button"
                  >
                    <FiX className="h-4 w-4" />
                  </motion.button>
                ) : null}
              </AnimatePresence>
            </div>
            <div className="flex min-h-[18px] items-center justify-between gap-3 text-[11px] text-slate-900/65 dark:text-slate-400">
              <span>Esc clears search.</span>
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={isSearchPending ? "pending" : "ready"}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  initial={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {isSearchPending ? "Filtering results..." : "Results ready"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-2">
            <label
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-900 dark:text-slate-300"
              htmlFor={categoryId}
            >
              Category
            </label>
            <Select
              className="border-white/40 bg-white/85 text-slate-950 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
              id={categoryId}
              onChange={(event) => onCategoryChange(event.target.value)}
              value={activeCategory}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <label
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-900 dark:text-slate-300"
              htmlFor={sortId}
            >
              Sort
            </label>
            <Select
              className="border-white/40 bg-white/85 text-slate-950 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
              id={sortId}
              onChange={(event) => onSortChange(event.target.value)}
              value={sortBy}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex items-end gap-3">
            <Button
              className="h-[50px] w-full bg-slate-950 text-white hover:bg-slate-800 sm:w-auto dark:bg-white/12 dark:text-slate-100 dark:hover:bg-white/18"
              onClick={handleReset}
              variant="ghost"
            >
              <FiSliders className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2 rounded-[20px] border border-white/35 bg-white/26 px-4 py-3 text-sm text-slate-900/80 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06] sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0, y: 14 }}
          transition={{ delay: 0.08, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.p
              key={resultSummary}
              animate={{ opacity: 1, y: 0 }}
              aria-live="polite"
              className="font-semibold tracking-[-0.02em] text-slate-950 dark:text-slate-100"
              exit={{ opacity: 0, y: -6 }}
              initial={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {resultSummary}
            </motion.p>
          </AnimatePresence>
          <span className="inline-flex w-fit rounded-full border border-white/45 bg-white/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-900/70 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-300">
            {hasActiveFilters ? "Filtered view" : "All posts"}
          </span>
        </motion.div>
      </div>
    </Card>
  );
});

export { FilterToolbar };
