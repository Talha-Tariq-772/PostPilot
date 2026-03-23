import { MotionConfig } from "framer-motion";
import { AppToaster } from "components/system/AppToaster";
import { PostsProvider } from "features/posts/context/PostsContext";
import { ThemeProvider } from "providers/ThemeProvider";

function AppProviders({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PostsProvider>
          {children}
          <AppToaster />
        </PostsProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export { AppProviders };
