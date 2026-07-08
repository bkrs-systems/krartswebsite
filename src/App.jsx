import './App.css'
import pastWorkCollage from './assets/past-work/collage.jpg'

const sections = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gurukulam', href: '#gurukulam' },
  { label: 'Past Work', href: '#past-work' },
  { label: 'Featured', href: '#featured' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  {
    title: 'Concert Presentation',
    text: 'Curated live performances with thoughtful programming, polished production, and a strong audience experience.',
  },
  {
    title: 'Tour & Venue Coordination',
    text: 'Support for venue planning, schedules, logistics, artist coordination, and event execution across cities.',
  },
  {
    title: 'Cultural Programming',
    text: 'Programs that honor tradition while embracing fresh presentation formats for contemporary audiences.',
  },
  {
    title: 'Gurukulam Online Learning',
    text: 'An online platform for teaching Indian classical music with structured access to teachers, students, and learning continuity.',
  },
]

const highlights = [
  'Artist-focused planning',
  'Refined stage and audience experience',
  'Professional production coordination',
  'Online Indian classical music learning',
  'Built for premium cultural presentations',
]

const focusItems = [
  'Premium positioning for live arts events',
  'Flexible structure for artist and venue partnerships',
  'Digital learning pathways through Gurukulam',
  'Strong fit for future touring and special presentations',
]

const pastWork = [
  {
    title: 'RaSa by RaGa',
    type: 'Presented production',
  },
  {
    title: 'Raaja by RaGa',
    type: 'Presented production',
  },
  {
    title: 'Rukmini Vijayakumar Tour',
    type: 'Artist tour',
  },
  {
    title: 'Vishakha Hari Tour',
    type: 'Artist tour',
  },
  {
    title: 'Savita Sreerm Tour',
    type: 'Artist tour',
  },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="KR Arts LLC home">
          <span>KR Arts LLC</span>
          <small>Arts | Events | Cultural Experiences</small>
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          {sections.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="outline-button" href="#contact">
          Get in touch
        </a>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Presenting meaningful artistic experiences</p>
            <h1>Elegant live arts presentation with a modern, professional touch.</h1>
            <p className="hero-text">
              KR Arts LLC is focused on presenting and supporting high-quality cultural programs,
              artist-led events, and thoughtfully produced live experiences.
            </p>
            <div className="button-row">
              <a className="primary-button" href="#about">
                Explore KR Arts
              </a>
              <a className="secondary-button" href="#featured">
                View featured focus
              </a>
            </div>
          </div>

          <aside className="highlight-panel" aria-label="KR Arts highlights">
            <p className="panel-kicker">What we bring</p>
            <div className="highlight-list">
              {highlights.map((item) => (
                <div className="highlight-item" key={item}>
                  <span aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <p className="panel-note">
              Built for artist management support, venue coordination, and premium cultural event
              presentation.
            </p>
          </aside>
        </section>

        <section className="split-section muted-band" id="about">
          <div>
            <p className="section-kicker">About</p>
            <h2>A focused identity for curated arts and event initiatives.</h2>
          </div>
          <div className="body-copy">
            <p>
              KR Arts LLC serves as a professional platform for developing and presenting artistic
              programs, cultural events, and special projects with care, clarity, and strong
              execution.
            </p>
            <p>
              The brand is designed to support live events, artist-facing initiatives, and future
              collaborations under a polished standalone identity.
            </p>
          </div>
        </section>

        <section className="content-section" id="services">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Services</p>
              <h2>Designed to support distinctive arts programming.</h2>
            </div>
            <p>
              A lean, premium-facing setup for live events, artist support, and production
              coordination.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split-section gurukulam-band" id="gurukulam">
          <div>
            <p className="section-kicker">Gurukulam</p>
            <h2>An online platform for learning Indian classical music.</h2>
          </div>
          <div className="body-copy">
            <p>
              Gurukulam extends the KR Arts mission beyond the concert hall, creating a dedicated
              digital space for students to learn Indian classical music with structure, access, and
              continuity.
            </p>
            <p>
              The platform is designed to support teacher-led learning, student engagement, and
              long-term musical growth while keeping the depth of the traditional guru-shishya
              relationship at the center.
            </p>
          </div>
        </section>

        <section className="content-section past-work-section" id="past-work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Past Presentations</p>
              <h2>Selected work KR Arts has helped bring to audiences.</h2>
            </div>
            <p>
              From signature RaGa productions to artist tours, KR Arts brings careful planning and
              polished execution to culturally rooted live experiences.
            </p>
          </div>

          <figure className="past-work-collage">
            <img
              src={pastWorkCollage}
              alt="Collage of KR Arts past concerts, tours, posters, and stage presentations"
            />
          </figure>

          <div className="past-work-list" aria-label="Selected past work">
            {pastWork.map((item) => (
              <article className="past-work-item" key={item.title}>
                <div>
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="split-section focus-band" id="featured">
          <div>
            <p className="section-kicker">Featured Focus</p>
            <h2>Where thoughtful presentation meets lasting artistic value.</h2>
            <p className="body-copy single">
              KR Arts LLC is positioned for refined productions that prioritize artistic integrity,
              audience connection, and a premium event experience from planning through execution.
            </p>
          </div>

          <div className="focus-list">
            {focusItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-band">
            <div>
              <p className="section-kicker">Contact</p>
              <h2>Let's create something memorable.</h2>
              <p className="body-copy single">
                For partnerships, event collaborations, artist programming, or venue-related
                inquiries, reach out to start the conversation.
              </p>
            </div>

            <address className="contact-card">
              <span>Company</span>
              <strong>KR Arts LLC</strong>

              <span>Email</span>
              <a href="mailto:vish@krartsllc.com">vish@krartsllc.com</a>

              <span>Focus</span>
              <strong>Arts Presentation | Cultural Events | Production Coordination</strong>

              <a className="mail-button" href="mailto:vish@krartsllc.com">
                Email KR Arts
              </a>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 KR Arts LLC. All rights reserved.</p>
        <p>Presented with clarity, care, and artistic intent.</p>
      </footer>
    </div>
  )
}

export default App
