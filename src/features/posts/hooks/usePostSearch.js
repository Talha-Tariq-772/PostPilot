import { useDeferredValue, useMemo } from "react";
import { ALL_CATEGORIES } from "utils/mockPosts";

function normalizeText(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function buildSearchDocument(post) {
  return normalizeText(
    [
      post.title,
      post.body,
      post.author,
      post.category,
      post.status,
      post.priority,
      post.tags.join(" "),
    ].join(" ")
  );
}

function getMatchScore(post, query, searchDocument) {
  if (!query) return 0;

  let score = 0;
  const title = normalizeText(post.title);
  const author = normalizeText(post.author);
  const tagMatch = post.tags.some((tag) => normalizeText(tag).includes(query));

  if (title.startsWith(query)) score += 8;
  if (title.includes(query)) score += 5;
  if (author.includes(query)) score += 3;
  if (tagMatch) score += 2;
  if (searchDocument.includes(query)) score += 1;

  return score;
}

function sortPosts(posts, sortBy) {
  const sortedPosts = [...posts];

  switch (sortBy) {
    case "engagement":
      return sortedPosts.sort((left, right) => right.engagementRate - left.engagementRate);
    case "readTime":
      return sortedPosts.sort((left, right) => right.readTime - left.readTime);
    case "title":
      return sortedPosts.sort((left, right) => left.title.localeCompare(right.title));
    case "recent":
    default:
      return sortedPosts.sort(
        (left, right) => new Date(right.createdAt) - new Date(left.createdAt)
      );
  }
}

export function usePostSearch(posts, { query, category, sortBy }) {
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = useMemo(
    () => normalizeText(deferredQuery),
    [deferredQuery]
  );

  const indexedPosts = useMemo(
    () =>
      posts.map((post) => ({
        post,
        searchDocument: buildSearchDocument(post),
      })),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const filteredIndex = indexedPosts
      .map((entry) => ({
        ...entry,
        score: getMatchScore(entry.post, normalizedQuery, entry.searchDocument),
      }))
      .filter(({ post, searchDocument, score }) => {
        const matchesCategory =
          category === ALL_CATEGORIES || post.category === category;
        const matchesQuery =
          normalizedQuery.length === 0 || score > 0 || searchDocument.includes(normalizedQuery);

        return matchesCategory && matchesQuery;
      });

    const mappedPosts = filteredIndex.map(({ post }) => post);
    const sortedPosts = sortPosts(mappedPosts, sortBy);

    if (!normalizedQuery) return sortedPosts;

    const scoreById = new Map(
      filteredIndex.map((entry) => [entry.post.id, entry.score])
    );

    return [...sortedPosts].sort((left, right) => {
      return (scoreById.get(right.id) ?? 0) - (scoreById.get(left.id) ?? 0);
    });
  }, [category, indexedPosts, normalizedQuery, sortBy]);

  return { items: filteredPosts, normalizedQuery };
}
