"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ComponentType } from "react";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { RollLabel } from "@/components/ui/roll-label";
import { links } from "@/lib/links";
import { ProductsMenu, ResourcesMenu, SolutionsMenu } from "./mega-menus";
import { MenuPanel } from "./menu-panel";
import { MobileMenu } from "./mobile-menu";

type MenuId = "products" | "solutions" | "resources";

type Menu = {
  id: MenuId;
  label: string;
  Panel: ComponentType<{ onNavigate: () => void }>;
  /** Pages that light up this item in the bar. */
  paths: string[];
};

const menus: Menu[] = [
  { id: "products", label: "Products", Panel: ProductsMenu, paths: [] },
  { id: "solutions", label: "Solutions", Panel: SolutionsMenu, paths: [] },
  {
    id: "resources",
    label: "Resources",
    Panel: ResourcesMenu,
    paths: [links.features, links.how, links.taxCoverage, links.help, links.accountants],
  },
];

/**
 * Pauses before the menus react, so sweeping across the bar does not flash one
 * open and a small slip does not close it. Switching between menus is quicker.
 */
const OPEN_DELAY = 170;
const SWITCH_DELAY = 50;
const CLOSE_DELAY = 100;

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const header = useRef<HTMLElement>(null);
  const panelId = useId();

  const clearTimers = useCallback(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
  }, []);

  const show = useCallback(
    (id: MenuId | null) => {
      clearTimers();
      setOpenMenu(id);
    },
    [clearTimers],
  );

  const hide = useCallback(() => show(null), [show]);

  const showSoon = (id: MenuId) => {
    clearTimers();
    if (openMenu !== id) openTimer.current = setTimeout(show, openMenu ? SWITCH_DELAY : OPEN_DELAY, id);
  };

  const hideSoon = useCallback(() => {
    clearTimers();
    closeTimer.current = setTimeout(hide, CLOSE_DELAY);
  }, [clearTimers, hide]);

  const closeAll = useCallback(() => {
    hide();
    setMobileOpen(false);
  }, [hide]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Send focus back to the button when it was inside the open menu.
      const button = header.current?.querySelector<HTMLButtonElement>(
        'button[aria-expanded="true"]',
      );
      if (button && header.current?.contains(document.activeElement)) button.focus();
      closeAll();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimers();
    };
  }, [clearTimers, closeAll]);

  // The page behind the mobile menu should not scroll, and the menu should not
  // stay open when the window grows to the desktop layout.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(width >= 64rem)");
    const onChange = () => desktop.matches && setMobileOpen(false);
    document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", onChange);
    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);

  const navLink = (active: boolean) =>
    `flex items-center gap-1 py-5 text-b3 transition-colors hover:text-brand-5 ${
      active ? "text-brand-5" : "text-grey-7"
    }`;

  const renderMenuButton = (menu: Menu) => {
    const isOpen = openMenu === menu.id;
    const active = isOpen || (!openMenu && menu.paths.includes(pathname));
    return (
      <li key={menu.id}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${panelId}-${menu.id}`}
          className={navLink(active)}
          onPointerEnter={(event) => event.pointerType === "mouse" && showSoon(menu.id)}
          onPointerLeave={() => clearTimeout(openTimer.current)}
          onClick={(event) => {
            // With a mouse, hovering opens and closes it; keyboard and touch toggle it.
            const fromMouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
            if (isOpen && !fromMouse) return hide();
            show(menu.id);
            // Opened from the keyboard: carry on inside the menu, once it is visible.
            if (event.detail === 0) {
              const panel = document.getElementById(`${panelId}-${menu.id}`);
              setTimeout(() => panel?.querySelector("a")?.focus({ preventScroll: true }), 60);
            }
          }}
        >
          {menu.label}
          <Icon
            name="chevron-down"
            size={14}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </li>
    );
  };

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 h-15 border-b border-grey-2 before:absolute before:inset-x-0 before:top-0 before:-bottom-px before:-z-10 before:transition-colors before:duration-200 lg:border-grey-9/6 ${
        openMenu || mobileOpen
          ? "before:bg-white"
          : "before:bg-white/70 before:backdrop-blur-xl before:backdrop-saturate-150"
      }`}
      onPointerLeave={(event) => event.pointerType === "mouse" && hideSoon()}
      onPointerEnter={() => clearTimeout(closeTimer.current)}
      onBlur={(event) => {
        if (event.relatedTarget && !header.current?.contains(event.relatedTarget as Node)) hide();
      }}
    >
      <div className="wrap flex h-full items-center justify-between pr-3 md:pr-7 lg:pr-10 xl:pr-24">
        <div className="flex items-center gap-8">
          <Link href={links.home} onClick={closeAll} onPointerEnter={hideSoon} className="rounded-sm">
            <Logo id="header-logo" />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5.5">
              {menus.map(renderMenuButton)}
              <li onPointerEnter={hideSoon}>
                <Link
                  href={links.pricing}
                  aria-current={pathname === links.pricing ? "page" : undefined}
                  className={navLink(!openMenu && pathname === links.pricing)}
                  onClick={closeAll}
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div
          className="hidden h-9.5 items-center gap-3 rounded-full border border-brand-1 bg-white/80 py-1 pr-1 pl-2 lg:flex"
          onPointerEnter={hideSoon}
        >
          <ThemeButton className="h-7.5 w-8" size={16} />
          <Link href={links.signIn} className="text-b3 text-brand-9 transition-colors hover:text-brand-5">
            Sign in
          </Link>
          <Link
            href={links.register}
            className="rounded-full bg-brand-6 px-4 py-1.25 text-b3 text-brand-0 transition duration-200 hover:bg-brand-7 active:scale-[0.98] active:bg-brand-8"
          >
            <RollLabel>Get started</RollLabel>
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {mobileOpen ? (
            <ThemeButton className="size-11" size={24} />
          ) : (
            <Link
              href={links.register}
              className="rounded-full bg-brand-6 px-4 py-2 text-b3 text-brand-0 transition duration-200 hover:bg-brand-7 active:scale-[0.98] active:bg-brand-8"
            >
              Get started
            </Link>
          )}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={`${panelId}-mobile`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full text-grey-8 transition-colors hover:bg-grey-9/5"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <Icon name={mobileOpen ? "close" : "menu"} size={44} />
          </button>
        </div>
      </div>

      <MenuPanel
        open={openMenu}
        idFor={(id) => `${panelId}-${id}`}
        menus={menus.map(({ id, Panel }) => ({ id, content: <Panel onNavigate={closeAll} /> }))}
      />

      <MobileMenu id={`${panelId}-mobile`} open={mobileOpen} onNavigate={closeAll} />
    </header>
  );
}

/** The dark theme has not been designed yet, so this button is shown but switched off. */
function ThemeButton({ className, size }: { className: string; size: number }) {
  return (
    <button
      type="button"
      disabled
      title="Dark theme is coming later"
      aria-label="Dark theme (coming later)"
      className={`grid place-items-center text-brand-9 ${className}`}
    >
      <Icon name="sun" size={size === 24 ? 22 : size} />
    </button>
  );
}
