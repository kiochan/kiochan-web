"use client";
import { ProgressProvider } from "@bprogress/next/app";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const NavigateToPage = createContext<(path: string) => void>(() => {});

// Only explicit page links opt in. History traversal, hash links, and query
// changes inside an editor or dashboard keep their own scroll behavior.
export function PageLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "onNavigate" | "scroll"> & {
  href: string;
}) {
  const navigate = useContext(NavigateToPage);
  if (href.includes("#")) return <Link {...props} href={href} />;
  return (
    <Link
      {...props}
      href={href}
      scroll={false}
      onNavigate={() => navigate(href)}
    />
  );
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}

export function NavigationProgress({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const destination = useRef<string | null>(null);
  const navigate = useCallback(
    (href: string) => {
      const [path, query] = href.split("?");
      if (!path || (pathname === path && query !== undefined)) return;
      destination.current = pathname === path ? null : path;
      if (pathname === path) scrollToTop();
    },
    [pathname],
  );
  useLayoutEffect(() => {
    if (destination.current === pathname) scrollToTop();
    destination.current = null;
  }, [pathname]);

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return (
    <ProgressProvider
      height="3px"
      color="var(--kio-color-brand)"
      shallowRouting
      options={{
        showSpinner: false,
        speed: reducedMotion ? 0 : 240,
        trickle: !reducedMotion,
      }}
      shouldCompareComplexProps
      disableSameURL
    >
      <NavigateToPage.Provider value={navigate}>
        {children}
      </NavigateToPage.Provider>
    </ProgressProvider>
  );
}
