import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiInbox } from "react-icons/fi";
import { Button } from "components/ui/Button";
import { Card } from "components/ui/Card";
import { EmptyState } from "components/ui/EmptyState";
import { SectionHeading } from "components/ui/SectionHeading";
import { formatReadingTime } from "utils/formatters";

const PostArchive = memo(function PostArchive({ items, onAddArchivePost }) {
  return (
    <Card className="space-y-7" id="library">
      <SectionHeading
        description="Bring strong archive posts back into the queue."
        eyebrow="Library"
        title="Archive recommendations"
        titleId="archive-recommendations-heading"
      />

      {items.length === 0 ? (
        <EmptyState
          centered
          description="No archive posts match the current filters."
          eyebrow="Archive"
          icon={FiInbox}
          title="Archive results are empty"
        />
      ) : (
        <motion.ul className="space-y-3.5" layout role="list">
          <AnimatePresence initial={false}>
            {items.map((post) => (
              <motion.li
                key={post.id}
                animate={{ opacity: 1, y: 0 }}
                className="group rounded-[26px] border border-stroke/70 bg-panel-elevated/80 p-4 transition duration-theme ease-theme hover:-translate-y-0.5 hover:border-cyan-200/70 dark:hover:border-cyan-400/20"
                exit={{ opacity: 0, y: -10 }}
                initial={{ opacity: 0, y: 14 }}
                layout
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <p className="surface-label">{post.category}</p>
                    <h3 className="text-lg font-bold tracking-[-0.03em] text-ink">
                      {post.title}
                    </h3>
                    </div>
                    <Button
                      onClick={() => onAddArchivePost(post)}
                      size="sm"
                      variant="secondary"
                    >
                      Add to queue
                    </Button>
                  </div>
                  <p className="line-clamp-2 text-sm text-muted">{post.body}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-muted">
                    <span className="rounded-full border border-stroke/70 px-3 py-1">
                      {formatReadingTime(post.readTime)}
                    </span>
                    <span className="rounded-full border border-stroke/70 px-3 py-1">
                      {post.engagementRate}% engagement
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </Card>
  );
});

export { PostArchive };
