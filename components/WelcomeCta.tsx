import Link from "next/link";
import { CalendarIcon } from "./Icons";

// Mobile scroll-lag fix: this card used to run a permanent
// requestAnimationFrame loop drawing 64 shadowBlur particles on a
// canvas that CSS already hid (display:none). The invisible repaint
// burned main-thread time every frame, even offscreen, and fought
// scrolling on phones. The design is unchanged: solid Primary card,
// no canvas.
export function WelcomeCta() {
  return (
    <div className="welcome-actions">
      <Link prefetch={false} scroll className="tour-cta" href="/book-tour-snp">
        <span className="tour-cta-icon"><CalendarIcon /></span>
        <span className="tour-cta-text">
          <small>Admissions Open</small>
          <strong>Book a Tour</strong>
          <span>See campus · Meet teachers</span>
        </span>
      </Link>
      <Link prefetch={false} scroll className="explore-card" href="/academics-snp">
        <small>Children to Adults</small>
        <strong>Explore Programs</strong>
        <span>Children Program · Ages 6 to 12</span>
        <span>General English · Age 14+</span>
        <span>Computer Skills · Age 10+</span>
      </Link>
      <p className="welcome-proof">English + Khmer&nbsp;&nbsp;·&nbsp;&nbsp;Safe Campus&nbsp;&nbsp;·&nbsp;&nbsp;Since 2013</p>
    </div>
  );
}
