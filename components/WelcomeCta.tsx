import Link from "next/link";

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
        <span className="tour-cta-arrow" aria-hidden="true">→</span>
        <span className="tour-cta-text">
          <small>Admissions Open</small>
          <strong>Book a Tour</strong>
          <span>See campus · Meet teachers</span>
        </span>
      </Link>
      <div className="welcome-programs">
        <small>Children to Adults</small>
        <strong>Explore Programs</strong>
        <Link prefetch={false} scroll href="/primary-school-siem-reap"><b>1</b><span>Children Program</span><em>Ages 6 to 12</em><i aria-hidden="true">→</i></Link>
        <Link prefetch={false} scroll href="/english-classes-siem-reap"><b>2</b><span>General English</span><em>Age 14+</em><i aria-hidden="true">→</i></Link>
        <Link prefetch={false} scroll href="/computer-classes-siem-reap"><b>3</b><span>Computer Skills</span><em>Age 10+</em><i aria-hidden="true">→</i></Link>
      </div>
      <p className="welcome-proof">English + Khmer&nbsp;&nbsp;·&nbsp;&nbsp;Safe Campus&nbsp;&nbsp;·&nbsp;&nbsp;Since 2013</p>
    </div>
  );
}
