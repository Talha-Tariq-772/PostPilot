import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiEdit3,
  FiFileText,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";
import { Button } from "components/ui/Button";
import { EmptyState } from "components/ui/EmptyState";
import { SectionHeading } from "components/ui/SectionHeading";
import { PostCard } from "features/posts/components/PostCard";

const PostFeed = memo(function PostFeed({
  canClearPosts,
  hasActiveFilters,
  highlightQuery,
  onClearPosts,
  onCreatePost,
  onResetFilters,
  onRestorePosts,
  posts,
  searchQuery,
}) {
  const hasPosts = posts.length > 0;
  const trimmedSearchQuery = searchQuery.trim();

  return (
    <section className="space-y-6" aria-labelledby="content-queue-heading">
      <SectionHeading
        action={
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              className="w-full sm:w-auto"
              onClick={onRestorePosts}
              variant="secondary"
            >
              <FiRefreshCw className="h-4 w-4" />
              Restore sample posts
            </Button>
            <Button
              aria-controls="clear-posts-dialog"
              aria-haspopup="dialog"
              className="w-full sm:w-auto"
              disabled={!canClearPosts}
              onClick={onClearPosts}
              variant="danger"
            >
              <FiTrash2 className="h-4 w-4" />
              Clear Posts
            </Button>
          </div>
        }
        description="Drafted, scheduled, and published posts."
        eyebrow="Workflow"
        title="Content queue"
        titleId="content-queue-heading"
      />

      <AnimatePresence mode="wait">
        {!hasPosts ? (
          <motion.div
            key={hasActiveFilters ? "filtered-empty" : "empty"}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {hasActiveFilters ? (
              <EmptyState
                action={
                  <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <Button className="w-full sm:w-auto" onClick={onCreatePost}>
                      <FiEdit3 className="h-4 w-4" />
                      Create Post
                    </Button>
                    <Button
                      className="w-full sm:w-auto"
                      onClick={onResetFilters}
                      variant="secondary"
                    >
                      <FiSearch className="h-4 w-4" />
                      Clear filters
                    </Button>
                  </div>
                }
                centered
                description={
                  trimmedSearchQuery
                    ? `No posts matched "${trimmedSearchQuery}". Try another keyword or create a post.`
                    : "Try another filter or create a post."
                }
                eyebrow="Search Results"
                icon={FiSearch}
                title="No posts match the active filters"
              />
            ) : (
              <EmptyState
                action={
                  <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <Button className="w-full sm:w-auto" onClick={onCreatePost}>
                      <FiEdit3 className="h-4 w-4" />
                      Create Post
                    </Button>
                    <Button
                      className="w-full sm:w-auto"
                      onClick={onRestorePosts}
                      variant="secondary"
                    >
                      <FiRefreshCw className="h-4 w-4" />
                      Restore sample posts
                    </Button>
                  </div>
                }
                centered
                description="No posts in the queue yet. Create one or restore sample posts."
                eyebrow="Empty Queue"
                icon={FiFileText}
                title="Your editorial queue is empty"
              />
            )}
          </motion.div>
        ) : (
          <motion.ul
            key="post-list"
            layout
            className="grid items-start gap-5 md:gap-6 xl:grid-cols-2"
            role="list"
          >
            <AnimatePresence mode="popLayout">
              {posts.map((post) => (
                <PostCard key={post.id} highlightQuery={highlightQuery} post={post} />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </AnimatePresence>
    </section>
  );
});

export { PostFeed };
