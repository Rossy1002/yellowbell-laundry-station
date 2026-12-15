"use client";

import { useEffect } from "react";
import Image from "next/image";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 yb-arrow">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Sparkle = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <path
      d="M20 1c1.8 12 6.9 17.2 19 19-12.1 1.8-17.2 7-19 19C18.2 27 13.1 21.8 1 20 13.1 18.2 18.2 13 20 1Z"
      fill="currentColor"
    />
  </svg>
);

function FlowerMark({ small = false }: { small?: boolean }) {
  return (
    <div className={`flower-mark ${small ? "flower-mark--small" : ""}`}>
      <img
        src="/yellowbell-logo.png"
        alt="Yellowbell smiling flower"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}

/* MULA SA UNANG CODE: Washer para sa hero-stage */
function HeroWasher() {
  return (
    <div
      className="washer-wrap"
      aria-label="A cheerful Yellowbell washing machine illustration"
    >
      <div className="washer-shadow" />
      <div className="washer">
        <div className="washer-top">
          <span className="washer-label">YELLOWBELL</span>
          <div className="washer-controls">
            <span />
            <span />
            <span className="washer-dial" />
          </div>
        </div>
        <div className="washer-door">
          <div className="washer-glass">
            <div className="laundry laundry-a" />
            <div className="laundry laundry-b" />
            <div className="laundry laundry-c" />
          </div>
        </div>
        <span className="washer-foot washer-foot-left" />
        <span className="washer-foot washer-foot-right" />
      </div>
      <div className="wash-badge">
        FRESH
        <br />
        &amp; FOLDED
      </div>
    </div>
  );
}

const services = [
  {
    no: "01",
    title: "Self Service",
    copy: "Fast, reliable machines for a brighter wash on your own time.",
    accent: "yellow",
    icon: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect x="15" y="8" width="50" height="64" rx="5" />
        <circle cx="40" cy="44" r="17" />
        <circle cx="40" cy="44" r="9" />
        <circle cx="56" cy="18" r="3" />
        <path d="M22 18h18" />
      </svg>
    ),
  },
  {
    no: "02",
    title: "Full Service",
    copy: "Drop it off. We’ll wash, dry, and neatly fold every piece for you.",
    accent: "white",
    icon: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M12 56h56l-7 13H19l-7-13Z" />
        <path d="M19 56l5-29h32l5 29" />
        <path d="M29 27c0-8 5-14 11-14s11 6 11 14" />
        <path d="M26 46h28" />
      </svg>
    ),
  },
  {
    no: "03",
    title: "Dry Cleaning",
    copy: "Careful cleaning for special fabrics, uniforms, and occasion wear.",
    accent: "cream",
    icon: (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 15c0-6 8-6 8 0 0 5-8 5-8 10" />
        <path d="M40 25 12 60h56L40 25Z" />
        <path d="M24 54h32" />
        <path d="M27 34 14 27M53 34l13-7" />
      </svg>
    ),
  },
];

export default function HomePage() {
  useEffect(() => {
    const targets = document.querySelectorAll(".yb-observe");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("on");
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <style>{`
        /* --- Keyframes mula sa ikalawang code --- */
        @keyframes ybNudge {
          0%, 88%, 100% { transform: scale(1.12); }
          92% { transform: scale(1.18) rotate(-18deg); }
          96% { transform: scale(1.12) rotate(14deg); }
        }
        @keyframes ybContinuousSlide {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes ybSpinSlow {
          to { transform: rotate(360deg); }
        }
        @keyframes ybFloat {
          50% { transform: translateY(-14px) rotate(-2deg); }
        }
        @keyframes ybTurn {
          0%, 70%, 100% { transform: scale(0.88); }
          80% { transform: scale(0.94) rotate(-14deg); }
          90% { transform: scale(0.88) rotate(10deg); }
        }

        /* --- Top Nav (mula sa ikalawang code) --- */
        .nav .brand .flower-mark img {
          animation: ybNudge 7s ease-in-out infinite;
        }
        .nav-links a {
          position: relative;
        }
        .nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -5px;
          height: 2px;
          width: 100%;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }
        .nav-links a:hover::after {
          transform: scaleX(1);
        }
        .nav-cta {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .nav-cta:hover {
          transform: translate(-3px, -3px);
          box-shadow: 4px 4px 0 #111111;
        }
        .nav-cta .yb-arrow {
          transition: transform 0.25s ease;
        }
        .nav-cta:hover .yb-arrow {
          transform: translateX(5px);
        }

        /* --- Marquee Banner (mula sa ikalawang code) --- */
        .yb-banner-bar {
          width: 100%;
          background: var(--black);
          color: var(--yellow);
          overflow: hidden;
          display: flex;
          align-items: center;
          height: 44px;
        }
        .yb-banner-track {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          width: max-content;
          animation: ybContinuousSlide 26s linear infinite;
          will-change: transform;
        }
        .yb-banner-bar:hover .yb-banner-track {
          animation-play-state: paused;
        }
        .yb-banner-group {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          flex-shrink: 0;
          gap: 1.5rem;
          padding-right: 1.5rem;
          font-family: "Anton", sans-serif;
          font-size: 18px;
          letter-spacing: 0.05em;
          line-height: 1;
          text-transform: uppercase;
        }
        .yb-banner-group span {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* --- Scroll Reveal Classes (mula sa ikalawang code) --- */
        .yb-ln {
          display: block;
          overflow: hidden;
          padding: 0.06em 0.04em 0.03em;
          margin: -0.06em -0.04em -0.03em;
        }
        .yb-ln > span {
          display: inline-block;
          transform: translateY(112%);
          transition: transform 0.9s cubic-bezier(0.2, 0.9, 0.2, 1) calc(var(--n, 0) * 0.13s);
        }
        .on .yb-ln > span {
          transform: none;
        }
        .yb-rv {
          opacity: 0;
          transform: translateY(34px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.2, 0.9, 0.2, 1);
          transition-delay: calc(var(--n, 0) * 0.13s);
        }
        .on .yb-rv {
          opacity: 1;
          transform: none;
        }

        /* --- Headings & Outline Text (mula sa ikalawang code) --- */
        .how-copy h2 .yb-ln > span {
          color: var(--black);
          text-shadow: none;
        }
        .how-copy h2 .yb-smile-outline {
          color: var(--white) !important;
          text-shadow: -3px -3px 0 #111, 3px -3px 0 #111, -3px 3px 0 #111, 3px 3px 0 #111 !important;
        }
        .footer-main h2 .yb-ln > span {
          color: var(--white);
        }
        .footer-main h2 .yb-load-yellow {
          color: var(--yellow) !important;
        }

        /* --- Services Cards (mula sa ikalawang code) --- */
        .service-card {
          transition:
            transform 0.35s cubic-bezier(0.2, 0.9, 0.2, 1),
            box-shadow 0.35s ease,
            opacity 0.8s ease;
        }
        .service-card:hover {
          transform: translate(-5px, -8px) rotate(-0.8deg) !important;
          box-shadow: 11px 13px 0 var(--black);
        }
        .service-card .service-icon svg {
          transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
        }
        .service-card:hover .service-icon svg {
          transform: rotate(-10deg) scale(1.18);
        }
        .service-card a .yb-arrow {
          transition: transform 0.3s ease;
        }
        .service-card:hover a .yb-arrow {
          transform: translateX(8px);
        }

        /* --- How It Works (mula sa ikalawang code + white circle frame fix) --- */
        .how .black-button {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .how .black-button:hover {
          transform: translate(-3px, -3px);
          box-shadow: 4px 4px 0 var(--black);
        }
        .how .black-button .yb-arrow {
          transition: transform 0.25s ease;
        }
        .how .black-button:hover .yb-arrow {
          transform: translateX(5px);
        }
        .how-visual .sunburst {
          animation: ybSpinSlow 50s linear infinite;
        }
        .how-visual .flower-mark {
          background: #ffffff !important;
          border-radius: 9999px !important;
          overflow: hidden !important;
          -webkit-clip-path: circle(50% at 50% 50%) !important;
          clip-path: circle(50% at 50% 50%) !important;
          animation: ybFloat 4.2s ease-in-out infinite;
        }
        .how-visual .flower-mark img {
          mix-blend-mode: multiply !important;
          transform: scale(0.88) !important;
          animation: ybTurn 9s ease-in-out infinite;
        }
        .how-visual .note {
          opacity: 0;
          transform: scale(0.5) rotate(-14deg);
          transition: all 0.6s cubic-bezier(0.3, 1.7, 0.5, 1) calc(0.45s + var(--n, 0) * 0.28s);
        }
        .how.on .how-visual .note-one {
          opacity: 1;
          transform: rotate(-4deg);
        }
        .how.on .how-visual .note-two {
          opacity: 1;
          transform: rotate(5deg);
        }
        .how.on .how-visual .note-three {
          opacity: 1;
          transform: rotate(3deg);
        }

        /* --- Contact / Footer (mula sa ikalawang code) --- */
        .footer-contact a {
          transition: color 0.2s ease, transform 0.25s ease;
        }
        .footer-contact a:hover {
          color: var(--yellow);
          transform: translateX(-8px);
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
          .yb-ln > span { transform: none !important; }
          .yb-rv, .how-visual .note { opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      <section className="hero !min-h-0" id="home">
        {/* MULA SA IKALAWANG CODE: Top Nav */}
        <nav className="nav shell relative z-30" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Yellowbell home">
            <FlowerMark small />
            <span>YELLOWBELL</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta relative z-30 cursor-pointer" href="/login">
            Login <Arrow />
          </a>
        </nav>

        {/* MULA SA IKALAWANG CODE: Eyebrow */}
        <div className="eyebrow shell">
          <span>A brighter kind of laundry</span>
          <span>Open daily • 7AM—9PM</span>
        </div>

        {/* MULA SA UNANG CODE (IMAGE_CCB40B): Hero Stage lamang */}
        <div className="hero-stage shell">
          <h1>
            <span>WASH</span>
            <span>HAPPY.</span>
          </h1>
          <div className="hero-copy">
            <strong>
              Less laundry.
              <br />
              More living.
            </strong>
            <p>
              Clean clothes, sunny service, and a little more time back in your
              day.
            </p>
          </div>
          <HeroWasher />
          <div className="palette" aria-label="Yellowbell brand colors">
            <div className="palette-card palette-cream">
              <b>Butter</b>
              <span>#FEEFB8</span>
            </div>
            <div className="palette-card palette-blue">
              <b>Powder</b>
              <span>#C4DAE8</span>
            </div>
            <div className="palette-card palette-brown">
              <b>Cocoa</b>
              <span>#432F2E</span>
            </div>
          </div>
          <a className="round-cta" href="#services">
            Explore
            <br />
            services <Arrow />
          </a>
          <Sparkle className="sparkle sparkle-one" />
          <Sparkle className="sparkle sparkle-two" />
        </div>

        {/* MULA SA IKALAWANG CODE: Marquee Banner */}
        <div className="yb-banner-bar" aria-hidden="true">
          <div className="yb-banner-track">
            {[0, 1].map((half) => (
              <div key={half} className="yb-banner-group">
                <span>SELF SERVICE</span>
                <span>✦</span>
                <span>FULL SERVICE</span>
                <span>✦</span>
                <span>DRY CLEANING</span>
                <span>✦</span>
                <span>PICK UP &amp; DELIVERY</span>
                <span>✦</span>
                <span>SELF SERVICE</span>
                <span>✦</span>
                <span>FULL SERVICE</span>
                <span>✦</span>
                <span>DRY CLEANING</span>
                <span>✦</span>
                <span>PICK UP &amp; DELIVERY</span>
                <span>✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MULA SA IKALAWANG CODE: Services */}
      <section className="services section-shell yb-observe" id="services">
        <div className="section-heading">
          <p className="kicker yb-rv">Choose your clean</p>
          <h2 aria-label="GOOD DAYS START WITH A FRESH FIT.">
            <span className="yb-ln">
              <span>GOOD DAYS START</span>
            </span>
            <span className="yb-ln">
              <span style={{ ["--n" as string]: 1 }}>
                WITH A <em>FRESH</em> FIT.
              </span>
            </span>
          </h2>
          <p className="section-intro yb-rv" style={{ ["--n" as string]: 3 }}>
            From quick self-service cycles to a full wash-and-fold, we make
            laundry day feel light.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, idx) => (
            <article
              className={`service-card service-card--${service.accent} yb-rv`}
              style={{ ["--n" as string]: idx }}
              key={service.no}
            >
              <div className="card-top">
                <span>{service.no}</span>
                <span>YB / SERVICE</span>
              </div>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <a href="#contact" aria-label={`Ask about ${service.title}`}>
                Learn more <Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* MULA SA IKALAWANG CODE: How it works */}
      <section className="how yb-observe" id="how">
        <div className="how-copy">
          <p className="kicker yb-rv" style={{ ["--n" as string]: 0 }}>
            Easy as one, two, clean
          </p>
          <h2 aria-label="DROP. WASH. SMILE.">
            <span className="yb-ln">
              <span style={{ ["--n" as string]: 0 }}>DROP.</span>
            </span>
            <span className="yb-ln">
              <span style={{ ["--n" as string]: 1 }}>WASH.</span>
            </span>
            <span className="yb-ln">
              <span className="yb-smile-outline" style={{ ["--n" as string]: 2 }}>
                SMILE.
              </span>
            </span>
          </h2>
          <p className="yb-rv" style={{ ["--n" as string]: 3 }}>
            Bring your basket or book a pickup. We’ll handle the rest with care,
            from the first spin to the final fold.
          </p>
          <div className="yb-rv" style={{ ["--n" as string]: 4 }}>
            <a className="black-button" href="tel:09175801303">
              Schedule a pickup <Arrow />
            </a>
          </div>
        </div>
        <div className="how-visual">
          <div className="sunburst" />
          <FlowerMark />
          <div className="note note-one" style={{ ["--n" as string]: 0 }}>
            <span>01</span> You drop
          </div>
          <div className="note note-two" style={{ ["--n" as string]: 1 }}>
            <span>02</span> We clean
          </div>
          <div className="note note-three" style={{ ["--n" as string]: 2 }}>
            <span>03</span> You shine
          </div>
        </div>
      </section>

      {/* MULA SA IKALAWANG CODE: Contact / Footer */}
      <footer id="contact" className="yb-observe">
        <div className="footer-main section-shell !flex !flex-col !gap-8 lg:!flex-row lg:!items-end lg:!justify-between">
          <div>
            <p className="kicker yb-rv" style={{ ["--n" as string]: 0 }}>
              Laundry day, sorted.
            </p>
            <h2 className="!mb-0" aria-label="LET’S GET YOUR LOAD OFF.">
              <span className="yb-ln">
                <span style={{ ["--n" as string]: 0 }}>LET’S GET</span>
              </span>
              <span className="yb-ln">
                <span style={{ ["--n" as string]: 1 }}>
                  YOUR <span className="yb-load-yellow">LOAD</span> OFF.
                </span>
              </span>
            </h2>
          </div>
          <div
            className="footer-contact !static !m-0 yb-rv"
            style={{ ["--n" as string]: 2 }}
          >
            <p>Pickup &amp; delivery</p>
            <a href="tel:09175801303">
              0917-580-1303 <small>GLOBE</small>
            </a>
            <a href="tel:09213876675">
              0921-387-6675 <small>SMART</small>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#home">
            <FlowerMark small />
            <span>YELLOWBELL</span>
          </a>
          <p>Self service • Full service • Dry cleaning</p>
          <p>© 2026 Yellowbell Laundry Station</p>
        </div>
      </footer>
    </main>
  );
}