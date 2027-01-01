"use client";

import Image from "next/image";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navLinks, quickLinks, site } from "@/data/site";
import { QuickIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [dropPos, setDropPos] = useState<{left:number;top:number}|null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setHidden(false);
  }
  const lastY = useRef(0);
  const hiddenRef = useRef(false);
  const applyHidden = useCallback((value: boolean) => {
    if (hiddenRef.current === value) return;
    hiddenRef.current = value;
    setHidden(value);
  }, []);
  const accumulated = useRef(0);
  const navInnerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openMenu) return;
    const measure = () => {
      const t = navInnerRef.current?.querySelector<HTMLElement>(".nav-item.open .nav-title");
      if (t) { const r = t.getBoundingClientRect(); setDropPos({left:r.left, top:r.bottom + 2}); }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [openMenu]);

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
          applyHidden(false);
        } else {
          // Accumulate distance so slow scrolling also toggles, while
          // tiny jitter never does. Direction change resets the count.
          if (Math.sign(delta) !== Math.sign(accumulated.current)) accumulated.current = 0;
          accumulated.current += delta;
          if (accumulated.current > 24) {
            accumulated.current = 0;
            applyHidden(true);
          } else if (accumulated.current < -24) {
            accumulated.current = 0;
            applyHidden(false);
          }
        }
        ticking = false;
      });
    };
    lastY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [applyHidden]);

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

  // Mobile scroll-lag fix: no prefetch-all. It fired 52 RSC requests
  // on load, competing with scrolling on phones. Hover/touch/focus
  // prefetch below still makes a menu tap instant.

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

  // Mouse hover / keyboard focus only. Touch pointerenter and touchstart
  // also fire when a finger lands to scroll, and prefetching then competes
  // with the scroll on phones. Tap navigation still loads normally.
  const warm = (href: string) => () => router.prefetch(href);
  const warmHover = (href: string) => (event: { pointerType: string }) => {
    if (event.pointerType === "mouse") router.prefetch(href);
  };

  return (
    <header className={hidden ? "site-header header-hidden" : "site-header"}>
      <div className="header-top">
        <div className="quick-links quick-links-left">
          {quickLinks.filter((link) => link.side === "left").map((link) => (
            <Link key={link.label} href={link.href} prefetch={false} scroll aria-label={link.ariaLabel} onPointerEnter={warmHover(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
              <QuickIcon name={link.icon} />
              <span>{link.label}</span>
            </Link>
          ))}
        </div>

        <Link className="brand" href="/" prefetch={false} scroll onPointerEnter={warmHover("/")}>
          <Image quality={75} src={site.logo} alt="SNP International School logo" width={54} height={54} sizes="54px" loading="eager" />
          <span className="brand-text">
            <strong>SNP</strong>
            <span className="brand-line2">International School</span>
            <small><span>Cambodia · </span><b className="brand-since">SINCE 2013</b></small>
          </span>
        </Link>

        <div className="quick-links quick-links-right">
          {quickLinks.filter((link) => link.side === "right").map((link) => (
            <Link key={link.label} href={link.href} prefetch={false} scroll aria-label={link.ariaLabel} onPointerEnter={warmHover(link.href)} onFocus={warm(link.href)} className={"hideOnPhone" in link && link.hideOnPhone ? "hide-phone" : undefined}>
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
                onMouseEnter={() => {
                  // Touch tap also fires mouseenter before click: it opened
                  // the menu, then the caret click toggled it shut, so the
                  // mobile dropdown never stayed open. Hover-open only for
                  // a real mouse; touch uses the caret click.
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setOpenMenu(link.children ? link.label : null);
                  }
                }}
                onMouseLeave={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOpenMenu(null);
                }}
              >
                <span className="nav-title">
                  <Link
                    href={link.href}
                    prefetch={false}
                    scroll
                    onPointerEnter={warmHover(link.href)}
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
                  <div className="nav-dropdown" role="menu" aria-label={`${link.label} submenu`} style={dropPos ? {"--drop-left": `${dropPos.left}px`, "--drop-top": `${dropPos.top}px`} as React.CSSProperties : undefined}>
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        prefetch={false}
                        scroll={!child.href.includes("#")}
                        role="menuitem"
                        onPointerEnter={warmHover(child.href.split("#")[0])}
                        onFocus={warm(child.href.split("#")[0])}
                        onClick={() => setOpenMenu(null)}
                      >
                        <strong>{child.label}</strong>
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
