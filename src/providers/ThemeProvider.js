import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const ThemeContext = createContext(undefined);
const THEME_STORAGE_KEY = "postpilot-dashboard-theme";
const LIGHT_THEME = "light";
const DARK_THEME = "dark";
const SYSTEM_SOURCE = "system";
const USER_SOURCE = "user";
const THEME_SWITCH_CLASS = "theme-switching";

function getStoredTheme() {
  if (typeof window === "undefined") return null;

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    return storedTheme === LIGHT_THEME || storedTheme === DARK_THEME
      ? storedTheme
      : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return LIGHT_THEME;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? DARK_THEME
    : LIGHT_THEME;
}

function getInitialThemeState() {
  const systemTheme = getSystemTheme();

  if (typeof document !== "undefined") {
    const root = document.documentElement;
    const domTheme = root.dataset.theme;
    const domSource = root.dataset.themeSource;

    if (
      (domTheme === LIGHT_THEME || domTheme === DARK_THEME) &&
      (domSource === SYSTEM_SOURCE || domSource === USER_SOURCE)
    ) {
      return {
        theme: domTheme,
        systemTheme,
        preferenceSource: domSource,
      };
    }
  }

  const storedTheme = getStoredTheme();

  return {
    theme: storedTheme ?? systemTheme,
    systemTheme,
    preferenceSource: storedTheme ? USER_SOURCE : SYSTEM_SOURCE,
  };
}

function syncDomTheme(theme, preferenceSource) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const isDarkMode = theme === DARK_THEME;
  const themeColor = isDarkMode ? "#020617" : "#f6f8fc";
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  root.classList.toggle(DARK_THEME, isDarkMode);
  root.dataset.theme = theme;
  root.dataset.themeSource = preferenceSource;
  root.style.colorScheme = isDarkMode ? DARK_THEME : LIGHT_THEME;

  if (metaThemeColor) metaThemeColor.setAttribute("content", themeColor);
}

function persistTheme(theme, preferenceSource) {
  if (typeof window === "undefined") return;

  try {
    if (preferenceSource === USER_SOURCE) {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      return;
    }

    window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Ignore storage failures and keep the theme responsive.
  }
}

function ThemeProvider({ children }) {
  const [themeState, setThemeState] = useState(getInitialThemeState);
  const { preferenceSource, systemTheme, theme } = themeState;
  const isDarkMode = theme === DARK_THEME;
  const hasMountedRef = useRef(false);
  const themeTimeoutRef = useRef();

  useLayoutEffect(() => {
    if (typeof document === "undefined") return undefined;

    const root = document.documentElement;

    function finishThemeUpdate() {
      root.classList.add(THEME_SWITCH_CLASS);
      syncDomTheme(theme, preferenceSource);
      persistTheme(theme, preferenceSource);

      window.clearTimeout(themeTimeoutRef.current);
      themeTimeoutRef.current = window.setTimeout(() => {
        root.classList.remove(THEME_SWITCH_CLASS);
      }, 260);
    }

    const canUseViewTransition =
      hasMountedRef.current &&
      typeof document.startViewTransition === "function" &&
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (canUseViewTransition) {
      document.startViewTransition(() => {
        finishThemeUpdate();
      });
    } else {
      finishThemeUpdate();
    }

    hasMountedRef.current = true;

    return () => {
      window.clearTimeout(themeTimeoutRef.current);
    };
  }, [preferenceSource, theme]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function handleSystemThemeChange(event) {
      const nextSystemTheme = event.matches ? DARK_THEME : LIGHT_THEME;

      setThemeState((currentState) => {
        if (currentState.preferenceSource === SYSTEM_SOURCE) {
          return {
            ...currentState,
            systemTheme: nextSystemTheme,
            theme: nextSystemTheme,
          };
        }

        return {
          ...currentState,
          systemTheme: nextSystemTheme,
        };
      });
    }

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleSystemThemeChange);
      return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
    }

    mediaQuery.addListener(handleSystemThemeChange);
    return () => mediaQuery.removeListener(handleSystemThemeChange);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const frameId = window.requestAnimationFrame(() => {
      document.documentElement.classList.add("theme-ready");
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    setThemeState((currentState) => {
      const resolvedTheme =
        typeof nextTheme === "function" ? nextTheme(currentState.theme) : nextTheme;

      if (resolvedTheme !== LIGHT_THEME && resolvedTheme !== DARK_THEME) {
        return currentState;
      }

      return {
        ...currentState,
        theme: resolvedTheme,
        preferenceSource: USER_SOURCE,
      };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) =>
      currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME
    );
  }, [setTheme]);

  const value = useMemo(
    () => ({
      theme,
      isDarkMode,
      isLightMode: theme === LIGHT_THEME,
      preferenceSource,
      systemTheme,
      setTheme,
      toggleTheme,
    }),
    [isDarkMode, preferenceSource, setTheme, systemTheme, theme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useTheme() {
  const context = useContext(ThemeContext);

  if (!context)
    throw new Error("useTheme must be used within the ThemeProvider");

  return context;
}

export { ThemeProvider, useTheme };
