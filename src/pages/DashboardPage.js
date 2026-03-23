import { memo, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiActivity,
  FiAlertTriangle,
  FiClock,
  FiLayers,
  FiTarget,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { AppShell } from "components/layout/AppShell";
import { Button } from "components/ui/Button";
import { Card } from "components/ui/Card";
import { StatCard } from "components/ui/StatCard";
import { usePosts } from "features/posts/context/PostsContext";
import { DashboardSkeleton } from "features/posts/components/DashboardSkeleton";
import { FilterToolbar } from "features/posts/components/FilterToolbar";
import { InsightsPanel } from "features/posts/components/InsightsPanel";
import { PostArchive } from "features/posts/components/PostArchive";
import { PostComposer } from "features/posts/components/PostComposer";
import { PostFeed } from "features/posts/components/PostFeed";
import { usePostDashboard } from "features/posts/hooks/usePostDashboard";
import { formatPercent } from "utils/formatters";

const ClearPostsModal = memo(function ClearPostsModal({
  isOpen,
  onClose,
  onConfirm,
  totalPosts,
}) {
  const cancelButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      cancelButtonRef.current?.focus();
    });

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-md"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(event) => event.stopPropagation()}
          >
            <Card
              aria-describedby="clear-posts-description"
              aria-labelledby="clear-posts-title"
              aria-modal="true"
              className="w-full max-w-lg space-y-6"
              id="clear-posts-dialog"
              role="dialog"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex rounded-[22px] border border-danger/15 bg-danger/10 p-3 text-danger dark:bg-danger/15 dark:text-red-200">
                    <FiAlertTriangle className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <p className="surface-label">Confirm Action</p>
                    <h2
                      className="text-[1.7rem] font-bold tracking-[-0.04em] text-ink"
                      id="clear-posts-title"
                    >
                      Clear all posts?
                    </h2>
                  </div>
                </div>

                <Button
                  aria-label="Close confirmation dialog"
                  className="h-10 w-10 rounded-2xl p-0"
                  onClick={onClose}
                  variant="ghost"
                >
                  <FiX className="h-4 w-4" />
                </Button>
              </div>

              <p
                className="text-sm text-muted"
                id="clear-posts-description"
              >
                This removes {totalPosts} post{totalPosts === 1 ? "" : "s"} from
                the current queue. You can restore sample posts later.
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button
                  className="w-full sm:w-auto"
                  onClick={onClose}
                  ref={cancelButtonRef}
                  variant="ghost"
                >
                  Cancel
                </Button>
                <Button
                  className="w-full sm:w-auto"
                  onClick={onConfirm}
                  variant="danger"
                >
                  <FiTrash2 className="h-4 w-4" />
                  Clear Posts
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
});

const DashboardPage = memo(function DashboardPage() {
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const {
    activeCategory,
    addArchivePost,
    addPost,
    clearPosts,
    resetFilters,
    restorePosts,
    searchQuery,
    setActiveCategory,
    setSortBy,
    sortBy,
    updateSearchQuery,
  } = usePosts();
  const {
    categories,
    hasActiveFilters,
    isLoading,
    normalizedQuery,
    resultSummary,
    stats,
    statusDistribution,
    topPerformer,
    visibleArchive,
    visiblePosts,
  } = usePostDashboard();

  const sectionTransition = {
    duration: 0.34,
    ease: [0.22, 1, 0.36, 1],
  };

  function handleOpenClearModal() {
    setIsClearModalOpen(true);
  }

  function handleCloseClearModal() {
    setIsClearModalOpen(false);
  }

  function handleConfirmClearPosts() {
    clearPosts();
    setIsClearModalOpen(false);
  }

  const handleFocusComposer = useCallback(() => {
    document.getElementById("workflow")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.requestAnimationFrame(() => {
      document.getElementById("composer-title")?.focus();
    });
  }, []);

  return (
    <AppShell>
      <div className="space-y-5 md:space-y-6 xl:space-y-6">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 16 }}
          transition={sectionTransition}
        >
          <FilterToolbar
            activeCategory={activeCategory}
            categories={categories}
            hasActiveFilters={hasActiveFilters}
            onCategoryChange={setActiveCategory}
            onReset={resetFilters}
            onSearchChange={updateSearchQuery}
            onSortChange={setSortBy}
            resultSummary={resultSummary}
            searchQuery={searchQuery}
            sortBy={sortBy}
          />
        </motion.div>

        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 18 }}
              transition={{ ...sectionTransition, delay: 0.04 }}
            >
              <PostComposer onSubmit={addPost} />
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-4"
              initial={{ opacity: 0, y: 18 }}
              transition={{ ...sectionTransition, delay: 0.08 }}
            >
              <StatCard
                helper="Posts in the queue."
                icon={FiLayers}
                title="Content Queue"
                value={stats.totalPosts}
              />
              <StatCard
                helper="Queued for release."
                icon={FiTarget}
                title="Scheduled"
                value={stats.scheduledCount}
              />
              <StatCard
                helper="Average read time."
                icon={FiClock}
                title="Read Time"
                value={`${stats.averageReadTime.toFixed(1)} min`}
              />
              <StatCard
                helper="Average engagement."
                icon={FiActivity}
                title="Engagement"
                value={formatPercent(stats.averageEngagement / 100)}
              />
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-5 xl:grid-cols-[minmax(0,1.56fr)_minmax(320px,0.94fr)] xl:gap-6"
              initial={{ opacity: 0, y: 18 }}
              transition={{ ...sectionTransition, delay: 0.12 }}
            >
              <div className="min-w-0 space-y-5">
                <PostFeed
                  canClearPosts={stats.totalPosts > 0}
                  hasActiveFilters={hasActiveFilters}
                  highlightQuery={normalizedQuery}
                  onClearPosts={handleOpenClearModal}
                  onCreatePost={handleFocusComposer}
                  onResetFilters={resetFilters}
                  onRestorePosts={restorePosts}
                  posts={visiblePosts}
                  searchQuery={searchQuery}
                />
              </div>

              <div className="min-w-0 space-y-5">
                <InsightsPanel
                  stats={stats}
                  statusDistribution={statusDistribution}
                  topPerformer={topPerformer}
                />
                <PostArchive items={visibleArchive} onAddArchivePost={addArchivePost} />
              </div>
            </motion.div>

            <ClearPostsModal
              isOpen={isClearModalOpen}
              onClose={handleCloseClearModal}
              onConfirm={handleConfirmClearPosts}
              totalPosts={stats.totalPosts}
            />
          </>
        )}
      </div>
    </AppShell>
  );
});

export { DashboardPage };
