"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  { src: "/images/home/cover-walk-school.webp", alt: "SNP International School Siem Reap uniform students walking to school" },
  { src: "/images/home/home-hero-student-life.webp", alt: "SNP International School students in garden science and art activities" },
  { src: "/images/home/home-hero-classroom.webp", alt: "SNP International School students learning in the classroom" },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [restReady, setRestReady] = useState(false);
  const go = useCallback((next: number) => setIndex((next + slides.length) % slides.length), []);

  useEffect(() => {
    // Load slides 2-3 only when the phone is idle, not at a fixed 2.5s
    // while the parent may already be scrolling. Decode then never
    // competes with the first scroll.
    let idleId = 0;
    let timer = 0;
    const ready = () => setRestReady(true);
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(ready, { timeout: 4000 });
    } else {
      timer = (window as Window).setTimeout(ready, 2500);
    }
    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  // Mobile scroll-lag fix: do not swap/decode a full-width hero image
  // every 5s while the hero is scrolled offscreen.
  const heroRef = useRef<HTMLElement>(null);
  const heroVisible = useRef(true);
  useEffect(() => {
    const node = heroRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => { heroVisible.current = entries[0]?.isIntersecting ?? true; },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden && heroVisible.current) setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-label="SNP campus photos" ref={heroRef}>
      {slides.map((slide, slideIndex) => slideIndex > 0 && !restReady ? null : (
        <div className={slideIndex === index ? "hero-slide on" : "hero-slide"} key={slide.alt} aria-hidden={slideIndex !== index}>
          <Image quality={75} src={slide.src} alt={slide.alt} fill priority={slideIndex === 0} fetchPriority={slideIndex === 0 ? "high" : "low"} loading={slideIndex === 0 ? "eager" : "lazy"} sizes="(max-width: 1600px) 100vw, 1600px" />
        </div>
      ))}
      <button type="button" className="hero-arrow hero-arrow-left" aria-label="Previous photo" onClick={() => go(index - 1)}>‹</button>
      <button type="button" className="hero-arrow hero-arrow-right" aria-label="Next photo" onClick={() => go(index + 1)}>›</button>
      <div className="hero-dots">
        {slides.map((slide, slideIndex) => (
          <button key={slide.alt} type="button" aria-label={`Photo ${slideIndex + 1}`} className={slideIndex === index ? "on" : undefined} onClick={() => go(slideIndex)} />
        ))}
      </div>
    </section>
  );
}
