import { memo } from "react";
import { motion } from "framer-motion";
import { Badge } from "components/ui/Badge";
import { Card } from "components/ui/Card";
import { SectionHeading } from "components/ui/SectionHeading";
import { capitalize, formatCompactNumber } from "utils/formatters";

const toneByStatus = {
  published: "success",
  scheduled: "accent",
  draft: "warning",
};

const InsightsPanel = memo(function InsightsPanel({
  stats,
  statusDistribution,
  topPerformer,
}) {
  return (
    <Card className="space-y-7" id="analytics">
      <SectionHeading
        description="A quick view of queue health and performance."
        eyebrow="Signals"
        title="Workflow insights"
        titleId="workflow-insights-heading"
      />

      <div className="space-y-4 rounded-[28px] border border-stroke/70 bg-panel-elevated/65 p-5">
        {statusDistribution.map((entry) => (
          <div key={entry.status} className="space-y-2.5">
            <div className="flex items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-3">
                <Badge tone={toneByStatus[entry.status]}>{capitalize(entry.status)}</Badge>
                <span className="text-muted">{entry.count} posts</span>
              </div>
              <span className="font-semibold text-ink">{entry.share}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <motion.div
                animate={{ width: `${entry.share}%` }}
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300"
                initial={{ width: 0 }}
              />
            </div>
          </div>
        ))}
      </div>

      {topPerformer ? (
        <div className="rounded-[28px] border border-stroke/70 bg-panel-elevated/80 p-5">
          <div className="space-y-3.5">
            <p className="surface-label">Top performer</p>
            <h3 className="text-xl font-bold tracking-[-0.04em] text-ink">
              {topPerformer.title}
            </h3>
            <p className="line-clamp-3 text-sm text-muted">{topPerformer.body}</p>
            <div className="flex flex-wrap gap-4 text-sm text-muted">
              <span>{topPerformer.engagementRate}% engagement</span>
              <span>{formatCompactNumber(topPerformer.views)} views</span>
              <span>{topPerformer.readTime} min read</span>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[24px] border border-stroke/70 bg-panel-elevated/80 p-4">
          <p className="surface-label">Published</p>
          <p className="mt-2 text-2xl font-bold text-ink">{stats.publishedCount}</p>
        </div>
        <div className="rounded-[24px] border border-stroke/70 bg-panel-elevated/80 p-4">
          <p className="surface-label">High priority</p>
          <p className="mt-2 text-2xl font-bold text-ink">{stats.highPriorityCount}</p>
        </div>
      </div>
    </Card>
  );
});

export { InsightsPanel };
