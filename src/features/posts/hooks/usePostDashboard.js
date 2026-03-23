import { useMemo } from "react";
import { usePosts } from "features/posts/context/PostsContext";
import { usePostSearch } from "features/posts/hooks/usePostSearch";
import { ALL_CATEGORIES } from "utils/mockPosts";

function average(values) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function usePostDashboard() {
  const {
    posts,
    archivePosts,
    searchQuery,
    activeCategory,
    sortBy,
    isLoading,
  } = usePosts();

  const categories = useMemo(() => {
    const values = new Set(
      [...posts, ...archivePosts].map((post) => post.category)
    );

    return [ALL_CATEGORIES, ...Array.from(values).sort()];
  }, [archivePosts, posts]);

  const { items: visiblePosts, normalizedQuery } = usePostSearch(posts, {
    query: searchQuery,
    category: activeCategory,
    sortBy,
  });

  const { items: visibleArchive } = usePostSearch(archivePosts, {
    query: searchQuery,
    category: activeCategory,
    sortBy: "engagement",
  });

  const stats = useMemo(() => {
    const publishedCount = posts.filter((post) => post.status === "published").length;
    const scheduledCount = posts.filter((post) => post.status === "scheduled").length;
    const highPriorityCount = posts.filter((post) => post.priority === "high").length;

    return {
      totalPosts: posts.length,
      publishedCount,
      scheduledCount,
      highPriorityCount,
      averageReadTime: average(posts.map((post) => post.readTime)),
      averageEngagement: average(posts.map((post) => post.engagementRate)),
      searchResultCount: visiblePosts.length,
    };
  }, [posts, visiblePosts.length]);

  const statusDistribution = useMemo(() => {
    const totalPosts = posts.length || 1;

    return ["published", "scheduled", "draft"].map((status) => {
      const count = posts.filter((post) => post.status === status).length;
      return {
        status,
        count,
        share: Math.round((count / totalPosts) * 100),
      };
    });
  }, [posts]);

  const topPerformer = useMemo(
    () =>
      [...posts].sort((left, right) => right.engagementRate - left.engagementRate)[0] ??
      null,
    [posts]
  );

  const hasActiveFilters =
    normalizedQuery.length > 0 ||
    activeCategory !== ALL_CATEGORIES ||
    sortBy !== "recent";

  const visibleSearchLabel = searchQuery.trim();

  return {
    isLoading,
    categories,
    visiblePosts,
    visibleArchive: visibleArchive.slice(0, 6),
    normalizedQuery,
    stats,
    statusDistribution,
    topPerformer,
    hasActiveFilters,
    resultSummary: normalizedQuery
      ? `${visiblePosts.length} results matched "${visibleSearchLabel}".`
      : `${visiblePosts.length} posts in queue.`,
  };
}
