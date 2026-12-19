"use client";

import type { ReactNode } from "react";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { FanousIcon } from "@/components/shared/ramadhan-ornaments";
import { getRamadhanState } from "@/lib/ramadhan";
import { ThemeSwitcher } from "@/app/_components/theme-switcher";

export interface HeaderProps {
  appName?: string;
  isRamadhan?: boolean;
}

interface PrimaryNavItem {
  href: string;
  label: string;
  renderIcon: (className: string) => ReactNode;
}

interface SecondaryNavItem {
  href: string;
  label: string;
  description: string;
  badgeClass: string;
  renderIcon: (className: string) => ReactNode;
}

const PRIMARY_NAV_LINKS: PrimaryNavItem[] = [
  {
    href: "/",
    label: "Beranda",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: "/jadwal-sholat",
    label: "Jadwal Sholat",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    href: "/quran",
    label: "Al-Qur'an",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    href: "/kiblat",
    label: "Arah Kiblat",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="12 2 19 21 12 17 5 21 12 2" />
      </svg>
    ),
  },
  {
    href: "/doa-dzikir",
    label: "Doa & Dzikir",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

const SECONDARY_NAV_LINKS: SecondaryNavItem[] = [
  {
    href: "/asmaul-husna",
    label: "Asmaul Husna",
    description: "99 nama indah Allah & maknanya",
    badgeClass:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z" />
      </svg>
    ),
  },
  {
    href: "/zakat",
    label: "Kalkulator Zakat",
    description: "Hitung zakat maal, profesi & fitrah",
    badgeClass:
      "bg-amber-500/10 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8" />
        <path d="M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
      </svg>
    ),
  },
  {
    href: "/kalender-hijriah",
    label: "Kalender Hijriah",
    description: "Tanggal Hijriah & hari besar Islam",
    badgeClass:
      "bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
    renderIcon: (className) => (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
];

const NAV_PILL_BASE =
  "inline-flex shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-1.5 xl:py-2 text-[13px] xl:text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const NAV_PILL_ACTIVE =
  "bg-secondary text-secondary-foreground font-semibold ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25";

const NAV_PILL_INACTIVE =
  "font-medium text-muted-foreground hover:bg-muted hover:text-foreground";

function isRouteActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function HeaderContent({
  appName,
  isRamadhan,
}: {
  appName: string;
  isRamadhan: boolean;
}) {
  const pathname = usePathname();
  const currentPath = pathname ?? "";

  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [moreOpenPath, setMoreOpenPath] = useState<string | null>(null);
  const [moreHoverPreview, setMoreHoverPreview] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);
  const moreTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const mobileMenuOpen = mobileOpenPath === currentPath;
  const moreOpen = moreOpenPath === currentPath;
  const isMoreActive = SECONDARY_NAV_LINKS.some((item) =>
    isRouteActive(pathname, item.href)
  );

  const clearHoverCloseTimeout = (): void => {
    if (hoverCloseTimeoutRef.current !== null) {
      clearTimeout(hoverCloseTimeoutRef.current);
      hoverCloseTimeoutRef.current = null;
    }
  };

  const closeMore = (): void => {
    clearHoverCloseTimeout();
    setMoreOpenPath(null);
    setMoreHoverPreview(false);
  };

  const setMobileMenuOpen = (open: boolean): void => {
    setMobileOpenPath(open ? currentPath : null);
  };

  useEffect(() => {
    return () => {
      clearHoverCloseTimeout();
    };
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target as Node | null;
      if (moreRef.current && target && !moreRef.current.contains(target)) {
        clearHoverCloseTimeout();
        setMoreOpenPath(null);
        setMoreHoverPreview(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen && !mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape") return;

      if (moreOpen) {
        clearHoverCloseTimeout();
        setMoreOpenPath(null);
        setMoreHoverPreview(false);
        moreTriggerRef.current?.focus();
      }

      if (mobileMenuOpen) {
        setMobileOpenPath(null);
        mobileToggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen, mobileMenuOpen]);

  const handleMorePointerEnter = (
    event: React.PointerEvent<HTMLDivElement>
  ): void => {
    if (event.pointerType === "touch") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    clearHoverCloseTimeout();
    if (!moreOpen) {
      setMoreOpenPath(currentPath);
      setMoreHoverPreview(true);
    }
  };

  const handleMorePointerLeave = (
    event: React.PointerEvent<HTMLDivElement>
  ): void => {
    if (event.pointerType === "touch") return;
    if (!moreHoverPreview) return;

    clearHoverCloseTimeout();
    hoverCloseTimeoutRef.current = setTimeout(() => {
      setMoreOpenPath(null);
      setMoreHoverPreview(false);
      hoverCloseTimeoutRef.current = null;
    }, 150);
  };

  const handleMoreTriggerClick = (): void => {
    clearHoverCloseTimeout();
    if (moreOpen && moreHoverPreview) {
      setMoreHoverPreview(false);
      return;
    }

    if (moreOpen) {
      setMoreOpenPath(null);
      setMoreHoverPreview(false);
      return;
    }

    setMoreOpenPath(currentPath);
    setMoreHoverPreview(false);
  };

  const handleMoreBlur = (event: React.FocusEvent<HTMLDivElement>): void => {
    const nextTarget = event.relatedTarget as Node | null;
    if (
      moreOpen &&
      nextTarget &&
      moreRef.current &&
      !moreRef.current.contains(nextTarget)
    ) {
      closeMore();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 xl:px-8">
        {/* Zone A: Brand Lockup & Optional Ramadhan Badge */}
        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white shadow-xs transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <svg
                className="h-[18px] w-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                <path d="M19 3v4" />
                <path d="M21 5h-4" />
              </svg>
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="whitespace-nowrap text-[15px] font-bold leading-tight tracking-tight text-foreground xl:text-base">
                {appName}
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Islamic Companion
              </span>
            </div>
          </Link>

          {/* Ramadhan Header Accent (Visible ONLY when isRamadhan is true) */}
          {isRamadhan && (
            <div className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900 shadow-2xs sm:inline-flex xl:px-2.5 xl:py-1 xl:text-xs dark:border-amber-500/30 dark:bg-amber-950/60 dark:text-amber-300">
              <FanousIcon className="h-3.5 w-3.5 shrink-0 text-amber-500 animate-pulse motion-reduce:animate-none" />
              <span>Ramadhan 1448 H</span>
            </div>
          )}
        </div>

        {/* Zone B: Desktop Primary Navigation + "Lainnya" Disclosure */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {PRIMARY_NAV_LINKS.map((link) => {
            const isActive = isRouteActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`${NAV_PILL_BASE} ${
                  isActive ? NAV_PILL_ACTIVE : NAV_PILL_INACTIVE
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div
            ref={moreRef}
            className="relative shrink-0"
            onPointerEnter={handleMorePointerEnter}
            onPointerLeave={handleMorePointerLeave}
            onBlur={handleMoreBlur}
          >
            <button
              ref={moreTriggerRef}
              type="button"
              onClick={handleMoreTriggerClick}
              aria-expanded={moreOpen}
              aria-controls="header-more-menu"
              data-active={isMoreActive ? "true" : undefined}
              className={`${NAV_PILL_BASE} cursor-pointer gap-1 ${
                isMoreActive
                  ? NAV_PILL_ACTIVE
                  : moreOpen
                    ? "bg-muted font-medium text-foreground"
                    : NAV_PILL_INACTIVE
              }`}
            >
              <span>Lainnya</span>
              <svg
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
                  moreOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {moreOpen && (
              <div
                id="header-more-menu"
                className="absolute right-0 top-full z-50 mt-2 w-72 origin-top-right rounded-2xl border border-border bg-popover/98 p-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-xl before:absolute before:inset-x-0 before:bottom-full before:h-2 before:content-[''] dark:shadow-black/40"
              >
                <ul className="flex flex-col gap-0.5">
                  {SECONDARY_NAV_LINKS.map((item) => {
                    const isActive = isRouteActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={closeMore}
                          className={`group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isActive
                              ? "bg-secondary/90 text-secondary-foreground ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25"
                              : "text-popover-foreground hover:bg-muted/80"
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.badgeClass}`}
                          >
                            {item.renderIcon("h-[18px] w-[18px] shrink-0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold leading-tight">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                              {item.description}
                            </span>
                          </span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </nav>

        {/* Zone C: Theme Switcher & Mobile Burger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden shrink-0 items-center sm:flex">
            <ThemeSwitcher variant="desktop" />
          </div>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-card/60 text-foreground transition-colors duration-150 hover:bg-muted motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Panel */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-slate-950/25 backdrop-blur-[2px] lg:hidden"
          />
          <div
            id="mobile-nav-drawer"
            className="relative z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-card/98 px-4 py-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:shadow-black/40 lg:hidden"
          >
            {/* Mobile Ramadhan Header Banner (Visible ONLY when isRamadhan is true) */}
            {isRamadhan && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent px-3 py-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
                  <FanousIcon className="h-4 w-4 shrink-0 text-amber-500 animate-pulse motion-reduce:animate-none" />
                  <span>Marhaban Ya Ramadhan 1448 H</span>
                </div>
                <span className="text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Bulan Berkah
                </span>
              </div>
            )}

            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {PRIMARY_NAV_LINKS.map((link) => {
                const isActive = isRouteActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-secondary font-semibold text-secondary-foreground ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25"
                        : "font-medium text-foreground hover:bg-muted"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {link.renderIcon(
                        `h-[18px] w-[18px] shrink-0 ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`
                      )}
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-primary"
                      />
                    )}
                  </Link>
                );
              })}

              <div className="mt-3 border-t border-border/80 pt-3">
                <p className="mb-1.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Fitur Lainnya
                </p>
                <div className="flex flex-col gap-1">
                  {SECONDARY_NAV_LINKS.map((item) => {
                    const isActive = isRouteActive(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          isActive
                            ? "bg-secondary/90 text-secondary-foreground ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.badgeClass}`}
                        >
                          {item.renderIcon("h-[18px] w-[18px] shrink-0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-tight">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                            {item.description}
                          </span>
                        </span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 shrink-0 rounded-full bg-primary"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </nav>

            {/* Mobile Theme Switcher */}
            <div className="mt-3 border-t border-border pt-3">
              <ThemeSwitcher variant="mobile" />
            </div>
          </div>
        </>
      )}
    </header>
  );
}

function HeaderWithSearchParams({
  appName,
  isRamadhanProp,
}: {
  appName: string;
  isRamadhanProp?: boolean;
}) {
  const searchParams = useSearchParams();
  const forcedQuery = searchParams?.get("ramadhan") ?? null;
  const ramadhanState = getRamadhanState({ forcedQueryValue: forcedQuery });
  const activeRamadhan =
    isRamadhanProp !== undefined ? isRamadhanProp : ramadhanState.isRamadhan;

  return <HeaderContent appName={appName} isRamadhan={activeRamadhan} />;
}

export function Header({ appName = "Saku Muslim", isRamadhan }: HeaderProps) {
  const defaultState = getRamadhanState();
  const initialIsRamadhan =
    isRamadhan !== undefined ? isRamadhan : defaultState.isRamadhan;

  return (
    <Suspense
      fallback={
        <HeaderContent appName={appName} isRamadhan={initialIsRamadhan} />
      }
    >
      <HeaderWithSearchParams appName={appName} isRamadhanProp={isRamadhan} />
    </Suspense>
  );
}
