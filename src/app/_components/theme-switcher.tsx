"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

export interface ThemeSwitcherProps {
  variant?: "desktop" | "mobile";
  labels?: {
    light: string;
    dark: string;
    system: string;
  };
}

type ThemeMode = "light" | "dark" | "system";

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  activeIconClass: string;
  renderIcon: (className: string) => ReactNode;
}

const emptySubscribe = (): (() => void) => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function SunIcon({ className }: { className: string }) {
  return (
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
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className: string }) {
  return (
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
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function MonitorIcon({ className }: { className: string }) {
  return (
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
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function ThemeSwitcher({ variant = "desktop", labels }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();
  const isMounted = useIsMounted();

  const lightLabel = labels?.light || "Terang";
  const darkLabel = labels?.dark || "Gelap";
  const systemLabel = labels?.system || "Sistem";

  if (!isMounted) {
    if (variant === "mobile") {
      return (
        <div className="flex w-full flex-col gap-1.5">
          <span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Tema Tampilan
          </span>
          <div
            aria-hidden="true"
            className="h-[54px] w-full rounded-2xl border border-border bg-muted/60 animate-pulse motion-reduce:animate-none"
          />
        </div>
      );
    }

    return (
      <div
        aria-hidden="true"
        className="h-9 w-[98px] shrink-0 rounded-full border border-border bg-muted/60 animate-pulse motion-reduce:animate-none"
      />
    );
  }

  const options: ThemeOption[] = [
    {
      mode: "light",
      label: lightLabel,
      activeIconClass: "text-amber-500 dark:text-amber-400",
      renderIcon: (className) => <SunIcon className={className} />,
    },
    {
      mode: "dark",
      label: darkLabel,
      activeIconClass: "text-primary",
      renderIcon: (className) => <MoonIcon className={className} />,
    },
    {
      mode: "system",
      label: systemLabel,
      activeIconClass: "text-foreground",
      renderIcon: (className) => <MonitorIcon className={className} />,
    },
  ];

  if (variant === "mobile") {
    return (
      <div className="flex w-full flex-col gap-1.5">
        <span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Tema Tampilan
        </span>
        <div
          role="group"
          aria-label="Pilih Tema"
          className="grid grid-cols-3 gap-1 rounded-2xl border border-border bg-muted/80 p-1 dark:bg-muted/60"
        >
          {options.map((option) => {
            const isActive = theme === option.mode;
            return (
              <button
                key={option.mode}
                type="button"
                onClick={() => setTheme(option.mode)}
                aria-label={option.label}
                aria-pressed={isActive}
                className={`flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "bg-card text-foreground font-bold shadow-xs ring-1 ring-border/70"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {option.renderIcon(
                  `h-4 w-4 shrink-0 ${isActive ? option.activeIconClass : ""}`
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Desktop compact icon segmented pill
  return (
    <div
      role="group"
      aria-label="Pilih Tema"
      className="inline-flex h-9 w-[98px] shrink-0 items-center justify-between gap-0.5 rounded-full border border-border bg-muted/80 p-1 dark:bg-muted/60"
    >
      {options.map((option) => {
        const isActive = theme === option.mode;
        return (
          <button
            key={option.mode}
            type="button"
            onClick={() => setTheme(option.mode)}
            aria-label={option.label}
            title={option.label}
            aria-pressed={isActive}
            className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted ${
              isActive
                ? "bg-card text-foreground shadow-xs ring-1 ring-border/70"
                : "text-muted-foreground hover:bg-card/50 hover:text-foreground"
            }`}
          >
            {option.renderIcon(
              `h-4 w-4 shrink-0 ${isActive ? option.activeIconClass : ""}`
            )}
          </button>
        );
      })}
    </div>
  );
}
