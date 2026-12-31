"use client";

import Image from "next/image";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, quickLinks, routes, site } from "@/data/site";
import { QuickIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setHidden(false);
  }
  const lastY = useRef(0);
  const accumulated = useRef(0);
  const navInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY.current;
        lastY.current = y;
        // At the top the full header always shows, immediately.
        // The old time-based hysteresis could leave it hidden at y=0
        // after a fast scroll back up, with a white gap under the nav.
        if (y < 140) {
          accumulated.current = 0;
          setHidden(false);
        } else {
          // Accumulate distance so slow scrolling also toggles, while
          // tiny jitter never does. Direction change resets the count.
          if (Math.sign(delta) !== Math.sign(accumulated.current)) accumulated.current = 0;
          accumulated.current += delta;
          if (accumulated.current > 24) {
            accumulated.current = 0;
            setHidden(true);
          } else if (accumulated.current < -24) {
            accumulated.current = 0;
            setHidden(false);
          }
        }
        ticking = false;
      });
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tap outside the navigation, or Escape, closes the dropdown.
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest(".main-nav")) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  // Prefetch every page when the browser is idle, so a menu tap is instant.
  useEffect(() => {
    const prefetchAll = () => {
      for (const route of routes) {
        if (route !== pathname) router.prefetch(route);
      }
    };
    const idle = window.requestIdleCallback?.(prefetchAll, { timeout: 1500 });
    const timer = idle === undefined ? window.setTimeout(prefetchAll, 300) : undefined;
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [pathname, router]);

  // New page starts at the top instantly: no slide, no bottom-to-top scroll.
  useEffect(() => {
    lastY.current = 0;
    accumulated.current = 0;
    if (pathname && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
    // On phone the menu row scrolls sideways. Bring the active title
    // into view so News and Contact are never hidden off the right edge.
    const inner = navInnerRef.current;
    const active = inner?.querySelector<HTMLElement>("a.active");
    if (inner && active && inner.scrollWidth > inner.clientWidth) {
      const innerRect = inner.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      inner.scrollLeft = Math.max(
        0,
        inner.scrollLeft +
          (activeRect.left - innerRect.left) -
          (inner.clientWidth - activeRect.width) / 2,
      );
    }
  }, [pathname]);

  const warm = (href: string) => () => router.prefetch(href);

  return (
    <header className={hidden ? "site-header header-hidden" : "site-header"}>
      <div className="header-top">
        <div className="quick-links quick-links-left">
          {quickLinks.filter((link) => link.side === "left").map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <Link className="brand" href="/" prefetch scroll aria-label="SNP International School home" onPointerEnter={warm("/")} onTouchStart={warm("/")}>
          <Image quality={75} src={site.logo} alt="SNP International School logo" width={54} height={54} sizes="54px" priority fetchPriority="low" />
          <span className="brand-text">
            <strong>SNP</strong>
            <span className="brand-line2">International School</span>
            <small><span>Cambodia · </span><b className="brand-since">SINCE 2013</b></small>
          </span>
        </Link>

        <div className="quick-links quick-links-right">
          {quickLinks.filter((link) => link.side === "right").map((link) => (
            <Link key={link.label} href={link.href} prefetch scroll aria-label={link.ariaLabel} onPointerEnter={warm(link.href)} onTouchStart={warm(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <div className="main-nav-inner" ref={navInnerRef}>
          {navLinks.map((link) => {
            const active = pathname === link.href || link.children?.some((child) => child.href.split("#")[0] === pathname && pathname !== "/");
            const open = openMenu === link.label;
            return (
              <div
                key={link.label}
                className={open ? "nav-item open" : "nav-item"}
                onMouseEnter={() => setOpenMenu(link.children ? link.label : null)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span className="nav-title">
                  <Link
                    href={link.href}
                    prefetch
                    scroll
                    onPointerEnter={warm(link.href)}
                    onTouchStart={warm(link.href)}
                    onFocus={() => { warm(link.href)(); setOpenMenu(link.children ? link.label : null); }}
                    onClick={() => setOpenMenu(null)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={active ? "active" : undefined}
                  >
                    {link.label}
                  </Link>
                  {link.children ? (
                    <button
                      type="button"
                      className="nav-caret"
                      aria-label={`${link.label} menu`}
                      aria-expanded={open}
                      onClick={() => setOpenMenu(open ? null : link.label)}
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" /></svg>
                    </button>
                  ) : null}
                </span>
                {link.children ? (
                  <div className="nav-dropdown" role="menu" aria-label={`${link.label} submenu`}>
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        prefetch
                        scroll={!child.href.includes("#")}
                        role="menuitem"
                        onPointerEnter={warm(child.href.split("#")[0])}
                        onFocus={warm(child.href.split("#")[0])}
                        onClick={() => setOpenMenu(null)}
                      >
                        <strong>{child.label}</strong>
                        <small>{child.text}</small>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
