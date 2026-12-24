const navLinks = ['About', 'Practice', 'Team', 'FAQ']

const photoStrip = [
  { tag: 'Corporate Counsel', image: '/images/strip-1.jpg', alt: 'Lawyer presenting during a media training session' },
  { tag: 'Litigation Bench', image: '/images/strip-2.jpg', alt: 'European Court of Human Rights courtroom' },
  { tag: 'Legal Advisory', image: '/images/strip-3.jpg', alt: 'Hearing at the New York Court of Appeals' },
  { tag: 'Case Strategy', image: '/images/strip-4.jpg', alt: 'Law books in a library' },
]

const team = [
  { name: 'James R. Mitchell', role: 'Senior Associate', image: '/images/team-1.jpg' },
  { name: 'Sophia Bennett', role: 'Corporate Counsel', image: '/images/team-2.jpg' },
  { name: 'Matthew Clark', role: 'Associate Attorney', image: '/images/team-3.jpg' },
  { name: 'Henry Sullivan', role: 'Legal Advisor', image: '/images/team-4.jpg' },
]

const results = [
  {
    title: 'Achieving Justice in a High Profile Litigation',
    tag: 'Our Success Stories',
    image: '/images/result-1.jpg',
  },
  {
    title: "Protecting a Client's Intellectual Property Rights",
    tag: 'Outcomes That Matter',
    image: '/images/result-2.jpg',
  },
]

function Scales({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 11.5C5 7 9 3.8 16 3.8s11 3.2 11 7.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 7.6v16.2M13.6 7.6h4.8M7 11.6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 11.6 3.5 18.2a3.5 3.5 0 0 0 7 0L7 11.6ZM25 11.6l-3.5 6.6a3.5 3.5 0 0 0 7 0L25 11.6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10.5 24.6h11M12.5 24.6v3.2M16 24.6v3.2M19.5 24.6v3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Arrow({ className = '' }) {
  return (
    <span className={`arrow ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <svg viewBox="0 0 140 140">
        <defs>
          <path id="stamp-top" d="M19 70a51 51 0 0 1 102 0" />
          <path id="stamp-bottom" d="M19 70a51 51 0 0 0 102 0" />
        </defs>
        <circle cx="70" cy="70" r="67" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="1.6 3.4" />
        <circle cx="70" cy="70" r="42" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.4 3" />
        <text fontSize="12.5" fontWeight="600" letterSpacing="4.2" fill="currentColor" fontFamily="Inter, sans-serif">
          <textPath href="#stamp-top" startOffset="50%" textAnchor="middle">ASHWORTH</textPath>
        </text>
        <text fontSize="11" fontWeight="600" letterSpacing="3" fill="currentColor" fontFamily="Inter, sans-serif">
          <textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">EST – 2004</textPath>
        </text>
      </svg>
      <Scales className="stamp__icon" />
    </div>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <nav className="nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link} href="#top">{link}</a>
          ))}
        </nav>
        <a className="brand" href="#top" aria-label="Ashworth home">
          <Scales className="brand__icon" />
          <span>ASHWORTH</span>
        </a>
        <a className="btn btn--pill header__cta" href="#contact">
          Get In Touch <Arrow />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <h1 className="hero__title">Dedicated to Legal<br />Excellence outcomes.</h1>
        <p className="hero__lead">
          Twenty years of counsel across litigation, corporate strategy, and
          family law – built on precision, not promises.
        </p>
      </div>
      <div className="hero__media">
        <figure className="media media--hero">
          <img src="/images/hero.jpg" alt="United States Supreme Court Building with its Corinthian columns and portico" />
        </figure>
        <aside className="hero__stamp-card">
          <Stamp />
          <p>Every matter is handled by a named partner never passed down the chain.</p>
        </aside>
      </div>
    </section>
  )
}

function Support() {
  return (
    <section className="section support">
      <div className="container support__grid">
        <h2 className="display">Professional Legal<br />Support You Can<br />Trust &amp; Happy.</h2>
        <div className="support__side">
          <p>
            We approach each matter with focus and care, delivering solutions
            designed for long-term success.
          </p>
          <a className="btn btn--outline" href="#contact">
            Take The First Step <Arrow className="arrow--solid" />
          </a>
        </div>
      </div>
    </section>
  )
}

function PhotoStrip() {
  return (
    <section className="container photos" aria-label="Our practice in action">
      {photoStrip.map((p) => (
        <figure className="photo" key={p.tag}>
          <img src={p.image} alt={p.alt} loading="lazy" />
          <figcaption className="tag">{p.tag}</figcaption>
        </figure>
      ))}
    </section>
  )
}

function Stats() {
  return (
    <section className="section stats">
      <div className="container">
        <div className="stats__head">
          <h2 className="display">Dedicated to legal<br />excellence outcomes.</h2>
          <div className="stats__head-side">
            <p>
              Proven results and lasting client trust reflect our commitment to
              dependable legal solutions.
            </p>
            <a className="btn btn--outline" href="#contact">
              View Our Results <Arrow className="arrow--solid" />
            </a>
          </div>
        </div>
        <div className="stats__grid">
          <div className="stats__media">
            <img src="/images/stats.jpg" alt="Fordham law library shelves" loading="lazy" />
          </div>
          <div className="stats__cards">
            <div className="stat stat--dark stat--wide">
              <strong>95%</strong>
              <span>Success Rate</span>
            </div>
            <div className="stat stat--lime">
              <strong>20+</strong>
              <span>Years Experience</span>
            </div>
            <div className="stat stat--dark">
              <strong>1K+</strong>
              <span>Satisfied Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="team__head">
          <h2 className="display">Meet Our Legal,<br />Expert Team</h2>
          <p>Strategic guidance and strong representation for results.</p>
        </div>
        <div className="team__grid">
          {team.map((member) => (
            <article className="team__card" key={member.name}>
              <h3>{member.name}</h3>
              <p className="team__role" aria-hidden="true">{member.role}</p>
              <div className="team__photo">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <a className="btn btn--book" href="#contact">
                BOOK NOW <Arrow className="arrow--light" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section className="section results">
      <div className="container">
        <div className="results__head">
          <h2 className="display">Results That<br />Matter</h2>
          <p>
            We deliver strategic solutions and strong advocacy to achieve
            outcomes that truly make a difference for our clients.
          </p>
        </div>
        <div className="results__grid">
          {results.map((r) => (
            <article className="result" key={r.title}>
              <img className="result__img" src={r.image} alt="" loading="lazy" />
              <h3>{r.title}</h3>
              <div className="result__actions">
                <a className="tag tag--link" href="#contact">READ MORE</a>
                <a className="tag tag--outline" href="#contact">
                  <span aria-hidden="true">•</span> {r.tag}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand brand--light" href="#top" aria-label="Ashworth home">
              <Scales className="brand__icon" />
              <span>ASHWORTH</span>
            </a>
            <p>
              Legal counsel built on precision and plain talk. Serving clients
              across corporate, litigation, and family matters since 2004.
            </p>
            <ul className="socials">
              <li><a href="#top" aria-label="Facebook">f</a></li>
              <li><a href="#top" aria-label="X (Twitter)">X</a></li>
              <li><a href="#top" aria-label="Instagram">ig</a></li>
            </ul>
          </div>
          <nav className="footer__col" aria-label="Firm">
            <h4>Firm</h4>
            <a href="#top">About</a>
            <a href="#top">Practice</a>
            <a href="#team">Team</a>
            <a href="#top">FAQ</a>
          </nav>
          <nav className="footer__col" aria-label="Practice">
            <h4>Practice</h4>
            <a href="#top">Corporate Law</a>
            <a href="#top">Litigation</a>
            <a href="#top">Family Law</a>
            <a href="#top">Real Estate</a>
          </nav>
          <div className="footer__col footer__contact">
            <h4>Contact</h4>
            <a href="tel:+18005550142">
              <span className="footer__ico" aria-hidden="true">✆</span>
              <span><small>Call us</small>+1 (800) 555-0142</span>
            </a>
            <a href="mailto:consult@ashworth.com">
              <span className="footer__ico" aria-hidden="true">✉</span>
              <span><small>Mail us</small>consult@ashworth.com</span>
            </a>
            <p>
              <span className="footer__ico" aria-hidden="true">◉</span>
              <span><small>Address</small>148 Meridian Ave, Suite 900</span>
            </p>
          </div>
        </div>
        <div className="footer__wordmark" aria-hidden="true">ASHWORTH</div>
        <div className="footer__base">
          <p>© 2026 Peno Lab. All rights reserved.</p>
          <p className="footer__legal-links">
            <a href="#top">Privacy policy</a>
            <a href="#top">Terms of service</a>
            <a href="#top">Attorney Disclaimer</a>
          </p>
        </div>
        <p className="footer__disclaimer">
          Attorney Advertising. This website is for informational purposes only
          and does not constitute legal advice. Prior results do not guarantee a
          similar outcome. No attorney-client relationship is formed until a
          signed engagement letter is in place.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Support />
        <PhotoStrip />
        <Stats />
        <Team />
        <Results />
      </main>
      <Footer />
    </>
  )
}
