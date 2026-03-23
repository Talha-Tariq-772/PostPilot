import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { notifyError, notifySuccess } from "lib/notifications";
import {
  ALL_CATEGORIES,
  createPostFromDraft,
  generateArchivePosts,
  generateMockPosts,
} from "utils/mockPosts";

const PostsContext = createContext(undefined);

function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [archivePosts, setArchivePosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES);
  const [sortBy, setSortBy] = useState("recent");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const timeoutId = window.setTimeout(() => {
      if (!isMounted) return;

      setPosts(generateMockPosts());
      setArchivePosts(generateArchivePosts());
      setIsLoading(false);
    }, 950);

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const updateSearchQuery = useCallback((value) => {
    startTransition(() => {
      setSearchQuery(value);
    });
  }, []);

  const handleAddPost = useCallback((draft) => {
    try {
      const nextPost = createPostFromDraft(draft);

      setPosts((currentPosts) => [nextPost, ...currentPosts]);
      notifySuccess(
        "post-created",
        "Draft created and added to the editorial queue."
      );
    } catch {
      notifyError(
        "post-create-error",
        "The post could not be created. Check the input and try again."
      );
    }
  }, []);

  const handleAddArchivePost = useCallback((post) => {
    try {
      const importedPost = {
        ...post,
        id: `${post.id}-imported-${Date.now()}`,
        status: "scheduled",
        author: "Imported from archive",
        createdAt: new Date().toISOString(),
      };

      setPosts((currentPosts) => [importedPost, ...currentPosts]);
      notifySuccess(
        "archive-imported",
        "Archive story added to the live workflow."
      );
    } catch {
      notifyError(
        "archive-import-error",
        "The archive story could not be restored right now."
      );
    }
  }, []);

  const handleClearPosts = useCallback(() => {
    try {
      const clearedCount = posts.length;
      setPosts([]);
      notifySuccess(
        "posts-cleared",
        clearedCount === 1
          ? "1 post deleted from the editorial queue."
          : `${clearedCount} posts cleared from the editorial queue.`
      );
    } catch {
      notifyError(
        "posts-clear-error",
        "The editorial queue could not be cleared."
      );
    }
  }, [posts.length]);

  const handleRestorePosts = useCallback(() => {
    try {
      const nextSeed = Date.now() % 100000;
      setPosts(generateMockPosts(14, nextSeed));
      setArchivePosts(generateArchivePosts(18, nextSeed + 800));
      notifySuccess("posts-restored", "Sample content restored.");
    } catch {
      notifyError(
        "posts-restore-error",
        "Sample content could not be restored."
      );
    }
  }, []);

  const resetFilters = useCallback(() => {
    try {
      setActiveCategory(ALL_CATEGORIES);
      setSortBy("recent");
      setSearchQuery("");
      notifySuccess("filters-reset", "Search and filters reset.");
    } catch {
      notifyError(
        "filters-reset-error",
        "The filters could not be reset."
      );
    }
  }, []);

  const value = useMemo(
    () => ({
      posts,
      archivePosts,
      searchQuery,
      activeCategory,
      sortBy,
      isLoading,
      setActiveCategory,
      setSortBy,
      updateSearchQuery,
      addPost: handleAddPost,
      addArchivePost: handleAddArchivePost,
      clearPosts: handleClearPosts,
      restorePosts: handleRestorePosts,
      resetFilters,
    }),
    [
      activeCategory,
      archivePosts,
      handleAddArchivePost,
      handleAddPost,
      handleClearPosts,
      handleRestorePosts,
      isLoading,
      posts,
      resetFilters,
      searchQuery,
      sortBy,
      updateSearchQuery,
    ]
  );

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

function usePosts() {
  const context = useContext(PostsContext);

  if (!context)
    throw new Error("usePosts must be used within the PostsProvider");

  return context;
}

export { PostsProvider, usePosts };
