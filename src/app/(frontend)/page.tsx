import Image from 'next/image'

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Sparkle = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <path d="M20 1c1.8 12 6.9 17.2 19 19-12.1 1.8-17.2 7-19 19C18.2 27 13.1 21.8 1 20 13.1 18.2 18.2 13 20 1Z" fill="currentColor" />
  </svg>
);

function FlowerMark({ small = false }: { small?: boolean }) {
  return (
    <div className={`flower-mark ${small ? "flower-mark--small" : ""}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "100%", display: "block" }}
        aria-label="Yellowbell smiling flower"
      >
        <path
          d="M32 7C36.8 7 40.5 11.4 39.6 16.2C43.9 13.7 49.4 15.6 51.3 20.1C53.2 24.6 50.6 29.8 45.8 31.1C50.6 32.4 53.2 37.6 51.3 42.1C49.4 46.6 43.9 48.5 39.6 46C40.5 50.8 36.8 55.2 32 55.2C27.2 55.2 23.5 50.8 24.4 46C20.1 48.5 14.6 46.6 12.7 42.1C10.8 37.6 13.4 32.4 18.2 31.1C13.4 29.8 10.8 24.6 12.7 20.1C14.6 15.6 20.1 13.7 24.4 16.2C23.5 11.4 27.2 7 32 7Z"
          fill="#FFE600"
          stroke="#1A1512"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="28.5" r="2.1" fill="#1A1512" />
        <circle cx="36.5" cy="28.5" r="2.1" fill="#1A1512" />
        <path
          d="M27.5 34.5C28.8 36.8 35.2 36.8 36.5 34.5"
          stroke="#1A1512"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function Washer() {
  return (
    <div className="washer-wrap" aria-label="A cheerful Yellowbell washing machine illustration">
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
      <div className="wash-badge">FRESH<br />&amp; FOLDED</div>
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
  return (
    <main>
      <section className="hero" id="home">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Yellowbell home">
            <FlowerMark small />
            <span>YELLOWBELL</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="/login">Login <Arrow /></a>
        </nav>

        <div className="eyebrow shell">
          <span>A brighter kind of laundry</span>
          <span>Open daily • 7AM—9PM</span>
        </div>

        <div className="hero-stage shell">
          <h1><span>WASH</span><span>HAPPY.</span></h1>
          <div className="hero-copy">
            <strong>Less laundry.<br />More living.</strong>
            <p>Clean clothes, sunny service, and a little more time back in your day.</p>
          </div>
          <Washer />
          <div className="palette" aria-label="Yellowbell brand colors">
            <div className="palette-card palette-cream"><b>Butter</b><span>#FEEFB8</span></div>
            <div className="palette-card palette-blue"><b>Powder</b><span>#C4DAE8</span></div>
            <div className="palette-card palette-brown"><b>Cocoa</b><span>#432F2E</span></div>
          </div>
          <a className="round-cta" href="#services">
            Explore<br />services <Arrow />
          </a>
          <Sparkle className="sparkle sparkle-one" />
          <Sparkle className="sparkle sparkle-two" />
        </div>

        <div className="ticker" aria-hidden="true">
          <div>SELF SERVICE <span>✦</span> FULL SERVICE <span>✦</span> DRY CLEANING <span>✦</span> PICK UP &amp; DELIVERY <span>✦</span></div>
        </div>
      </section>

      <section className="services section-shell" id="services">
        <div className="section-heading">
          <p className="kicker">Choose your clean</p>
          <h2>GOOD DAYS START<br />WITH A <em>FRESH</em> FIT.</h2>
          <p className="section-intro">From quick self-service cycles to a full wash-and-fold, we make laundry day feel light.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className={`service-card service-card--${service.accent}`} key={service.no}>
              <div className="card-top"><span>{service.no}</span><span>YB / SERVICE</span></div>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <a href="#contact" aria-label={`Ask about ${service.title}`}>Learn more <Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="how" id="how">
        <div className="how-copy">
          <p className="kicker">Easy as one, two, clean</p>
          <h2>DROP.<br />WASH.<br /><span>SMILE.</span></h2>
          <p>Bring your basket or book a pickup. We’ll handle the rest with care, from the first spin to the final fold.</p>
          <a className="black-button" href="tel:09175801303">Schedule a pickup <Arrow /></a>
        </div>
        <div className="how-visual">
          <div className="sunburst" />
          <FlowerMark />
          <div className="note note-one"><span>01</span> You drop</div>
          <div className="note note-two"><span>02</span> We clean</div>
          <div className="note note-three"><span>03</span> You shine</div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-main section-shell">
          <p className="kicker">Laundry day, sorted.</p>
          <h2>LET’S GET<br />YOUR <span>LOAD</span> OFF.</h2>
          <div className="footer-contact">
            <p>Pickup &amp; delivery</p>
            <a href="tel:09175801303">0917-580-1303 <small>GLOBE</small></a>
            <a href="tel:09213876675">0921-387-6675 <small>SMART</small></a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#home"><FlowerMark small /><span>YELLOWBELL</span></a>
          <p>Self service • Full service • Dry cleaning</p>
          <p>© 2026 Yellowbell Laundry Station</p>
        </div>
      </footer>
    </main>
  );
}
