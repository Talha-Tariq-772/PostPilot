import { memo, useCallback, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FiBarChart2,
  FiClock,
  FiCopy,
  FiEye,
  FiFileText,
} from "react-icons/fi";
import { Button } from "components/ui/Button";
import { Badge } from "components/ui/Badge";
import { notifyError, notifySuccess } from "lib/notifications";
import { formatCompactNumber } from "utils/formatters";

const statusTone = {
  published: "success",
  scheduled: "accent",
  draft: "warning",
};

const priorityTone = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

const cardTransition = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
};

const cardEnterAnimation = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text, query) {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) return text;

  const pattern = new RegExp(`(${escapeRegExp(normalizedQuery)})`, "ig");
  const segments = text.split(pattern);

  if (segments.length <= 1) return text;

  return segments.map((segment, index) =>
    segment.toLowerCase() === normalizedQuery.toLowerCase() ? (
      <mark key={`${segment}-${index}`} className="match-highlight">
        {segment}
      </mark>
    ) : (
      segment
    )
  );
}

const MetricItem = memo(function MetricItem({ icon: Icon, text }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-[16px] border border-stroke/70 bg-panel-elevated/86 px-3 py-2 dark:bg-panel-elevated/72">
      <Icon className="h-[14px] w-[14px] shrink-0 text-slate-500 dark:text-slate-300" />
      <span className="min-w-0 truncate whitespace-nowrap overflow-hidden text-ellipsis text-[13px] font-medium text-slate-700 dark:text-slate-200">
        {text}
      </span>
    </div>
  );
});

async function copyToClipboard(value) {
  if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
    throw new Error("Clipboard unavailable");
  }

  await navigator.clipboard.writeText(value);
}

const PostCard = memo(function PostCard({ highlightQuery = "", post }) {
  const shouldReduceMotion = useReducedMotion();

  const details = useMemo(
    () => [
      {
        icon: FiClock,
        text: `${post.readTime} min read`,
      },
      {
        icon: FiEye,
        text: `${formatCompactNumber(post.views)} views`,
      },
      {
        icon: FiBarChart2,
        text: `${post.engagementRate}% engagement`,
      },
    ],
    [post.engagementRate, post.readTime, post.views]
  );

  const highlightedTitle = useMemo(
    () => highlightText(post.title, highlightQuery),
    [highlightQuery, post.title]
  );

  const highlightedBody = useMemo(
    () => highlightText(post.body, highlightQuery),
    [highlightQuery, post.body]
  );

  const highlightedTags = useMemo(
    () =>
      post.tags.map((tag) => ({
        tag,
        content: highlightText(tag, highlightQuery),
      })),
    [highlightQuery, post.tags]
  );

  const visibleTags = useMemo(() => highlightedTags.slice(0, 2), [highlightedTags]);
  const hiddenTagCount = Math.max(highlightedTags.length - visibleTags.length, 0);

  const handleCopyTitle = useCallback(async () => {
    try {
      await copyToClipboard(post.title);
      notifySuccess("post-title-copied", "Post title copied.");
    } catch {
      notifyError("post-copy-error", "Clipboard access is unavailable.");
    }
  }, [post.title]);

  const handleCopyBrief = useCallback(async () => {
    try {
      await copyToClipboard(`${post.title}\n\n${post.body}`);
      notifySuccess("post-brief-copied", "Post brief copied.");
    } catch {
      notifyError("post-copy-error", "Clipboard access is unavailable.");
    }
  }, [post.body, post.title]);

  return (
    <motion.li
      layout
      animate={cardEnterAnimation.animate}
      exit={cardEnterAnimation.exit}
      initial={cardEnterAnimation.initial}
      transition={cardTransition}
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
    >
      <article
        aria-labelledby={`post-title-${post.id}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 bg-panel/95 p-4 shadow-[0_28px_64px_-40px_rgba(15,23,42,0.26),0_10px_24px_-20px_rgba(15,23,42,0.16)] backdrop-blur-2xl transition duration-theme ease-theme dark:border-white/6 dark:shadow-[0_30px_72px_-42px_rgba(2,6,23,0.78),0_14px_24px_-20px_rgba(2,6,23,0.56)] sm:p-4"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300 to-emerald-300/0 opacity-90" />
        <div className="absolute inset-x-8 top-0 h-20 rounded-full bg-cyan-300/12 blur-3xl transition duration-theme ease-theme group-hover:opacity-100 dark:bg-cyan-300/10" />
        <div className="absolute -right-12 top-10 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-300/25 to-emerald-300/25 blur-3xl transition duration-theme ease-theme group-hover:scale-110 dark:from-cyan-300/10 dark:to-emerald-300/8" />

        <div className="relative flex h-full min-w-0 flex-col gap-3.5">
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="category">{post.category}</Badge>
              <Badge tone={statusTone[post.status]}>{post.status}</Badge>
              {post.priority === "high" ? (
                <Badge tone={priorityTone[post.priority]}>High priority</Badge>
              ) : null}
            </div>

            <div className="space-y-2.5">
              <h3
                id={`post-title-${post.id}`}
                className="clamp-2 max-w-full overflow-hidden text-[1.12rem] font-bold leading-[1.08] tracking-[-0.04em] text-slate-950 sm:text-[1.22rem] dark:text-slate-100"
              >
                {highlightedTitle}
              </h3>
              <p className="clamp-3 overflow-hidden text-[13px] leading-6 text-slate-600 dark:text-slate-300">
                {highlightedBody}
              </p>
            </div>
          </header>

          <div className="flex min-w-0 flex-nowrap items-center gap-2 overflow-hidden">
            {details.map((detail) => (
              <MetricItem
                key={detail.text}
                icon={detail.icon}
                text={detail.text}
              />
            ))}
          </div>

          <div className="mt-auto space-y-2.5 border-t border-stroke/70 pt-3">
            <div className="flex flex-wrap gap-2">
              {visibleTags.map(({ content, tag }) => (
                <span
                  key={tag}
                  className="inline-flex max-w-full items-center rounded-full border border-slate-800/90 bg-slate-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-100 shadow-[0_12px_24px_-20px_rgba(15,23,42,0.4)] transition duration-theme ease-theme group-hover:border-cyan-400/35 group-hover:bg-slate-800 group-hover:text-white dark:border-slate-600 dark:bg-slate-700/95 dark:text-slate-100 dark:group-hover:border-cyan-400/30 dark:group-hover:bg-slate-600 dark:group-hover:text-white"
                >
                  #{content}
                </span>
              ))}
              {hiddenTagCount > 0 ? (
                <span className="inline-flex items-center rounded-full border border-slate-800/90 bg-slate-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-200 dark:border-slate-600 dark:bg-slate-700/95 dark:text-slate-100">
                  +{hiddenTagCount}
                </span>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-2">
                <Button
                  className="min-w-0 flex-1 px-3 text-center sm:flex-none"
                  onClick={handleCopyTitle}
                  size="sm"
                  variant="secondary"
                >
                  <FiCopy className="h-4 w-4" />
                  Copy title
                </Button>
                <Button
                  className="min-w-0 flex-1 border border-stroke/70 bg-panel-elevated/80 px-3 text-center hover:border-cyan-200/80 hover:bg-panel sm:flex-none dark:border-white/8 dark:bg-white/[0.04] dark:hover:border-cyan-400/30 dark:hover:bg-white/[0.06]"
                  onClick={handleCopyBrief}
                  size="sm"
                  variant="ghost"
                >
                  <FiFileText className="h-4 w-4" />
                  Copy brief
                </Button>
            </div>
          </div>
        </div>
      </article>
    </motion.li>
  );
});

export { PostCard };
