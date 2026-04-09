import { useState } from "react";
import bedsRoom from "./assets/beds-room.webp.webp";

const highlights = [
  { value: "5.0", label: "rated by guests" },
  { value: "Upper East Side", label: "easy Manhattan location" },
  { value: "Daily", label: "open 10 AM to 8 PM" },
  { value: "30% Off", label: "first visit promotion" },
];

const rituals = [
  {
    tag: "Signature ritual",
    title: "Scalp Detox Therapy",
    text: "A slow, restorative treatment focused on scalp refresh, deep comfort, and that clean lighter feeling after stress starts to melt away.",
    points: [
      "Clean editorial card layout",
      "Premium service positioning",
      "Easy to adapt for real offers",
    ],
  },
  {
    tag: "Head spa session",
    title: "Relaxation Wash and Massage",
    text: "A warm, calming experience designed to soften tension, improve circulation, and help your whole body settle down.",
    points: [
      "Clear hierarchy for service details",
      "Luxury tone without visual clutter",
      "Works better on mobile than low-res photos",
    ],
  },
];

const comforts = [
  "Stress relief and calm nervous-system reset",
  "Scalp refresh with a cleaner healthier feeling",
  "A quieter luxury atmosphere on the Upper East Side",
  "Thoughtful one-on-one care instead of rushed service",
];

const atmosphereCards = [
  {
    title: "Warm luxury direction",
    text: "The palette, spacing, and typography are designed to make the brand feel calm, elevated, and intentionally premium.",
  },
  {
    title: "Client-trust structure",
    text: "The page moves cleanly from first impression to services, proof, FAQs, and booking action without visual noise.",
  },
  {
    title: "Better mobile experience",
    text: "Removing weak images lets the layout stay sharper and more polished on phones, where compression stands out the most.",
  },
];

const process = [
  {
    step: "01",
    title: "Arrive and unwind",
    text: "Step into a quiet, warm space designed to slow your pace from the first few minutes.",
  },
  {
    step: "02",
    title: "Scalp ritual begins",
    text: "We focus on cleansing, massage, and sensory comfort to help your scalp and body feel lighter.",
  },
  {
    step: "03",
    title: "Reset the whole mood",
    text: "The treatment is built to ease stress, tension, and the heavy feeling that builds up through the week.",
  },
  {
    step: "04",
    title: "Leave refreshed",
    text: "You walk out feeling cleaner, calmer, and more restored than when you came in.",
  },
];

const reviews = [
  {
    name: "Emily R.",
    time: "sample testimonial",
    text: "Beautiful, calming atmosphere and a very polished treatment flow. This kind of landing page makes the whole brand feel premium.",
  },
  {
    name: "Nina L.",
    time: "sample testimonial",
    text: "The visual direction feels modern, warm, and elevated. It is the kind of site that would fit a luxury wellness business really well.",
  },
];

const hours = [
  ["Monday", "10:00 AM - 8:00 PM"],
  ["Tuesday", "10:00 AM - 8:00 PM"],
  ["Wednesday", "10:00 AM - 8:00 PM"],
  ["Thursday", "10:00 AM - 8:00 PM"],
  ["Friday", "10:00 AM - 8:00 PM"],
  ["Saturday", "10:00 AM - 8:00 PM"],
  ["Sunday", "10:00 AM - 8:00 PM"],
];

const faqs = [
  {
    question: "What kind of business is this demo designed for?",
    answer:
      "This layout is ideal for spa, wellness, salon, beauty, and self-care brands that want a more premium digital presence.",
  },
  {
    question: "Can this design be adapted for a real client?",
    answer:
      "Yes. The content, brand, service cards, CTA buttons, reviews, and contact details can all be replaced quickly for a real business.",
  },
  {
    question: "Is the site responsive?",
    answer:
      "Yes. The layout is designed to work on desktop and mobile, including stacked sections, compact cards, and a sticky mobile CTA.",
  },
  {
    question: "What stack was used here?",
    answer:
      "This demo is built with React and Vite, with a custom responsive UI and no reliance on a generic theme.",
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const year = new Date().getFullYear();
  const phoneLink = "tel:+15552460189";
  const mapsLink = "https://maps.google.com/?q=Upper+East+Side,+New+York,+NY";
  const phoneLabel = "+1 (555) 246-0189";

  return (
    <div className="spa-page">
      <div className="background-glow background-glow-left" />
      <div className="background-glow background-glow-right" />

      <header className="spa-header">
        <div className="container nav-shell">
          <a className="brand-wrap" href="#top">
            <span className="brand-mark" />
            <span>
              <strong>Luxury Spa Demo</strong>
              <small>Portfolio concept for premium wellness brands</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#rituals">Services</a>
            <a href="#space">Space</a>
            <a href="#visit">Visit</a>
          </nav>

          <div className="nav-actions">
            <a className="btn btn-secondary" href={phoneLink}>
              Demo call CTA
            </a>
            <a className="btn btn-primary" href={mapsLink} target="_blank" rel="noreferrer">
              Demo directions
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Demo concept for spa and wellness brands</span>
              <h1>Luxury scalp care in a calm, warm, restorative digital experience.</h1>
              <p className="hero-text">
                A premium landing page concept built to show how a modern spa brand can
                feel elegant, trustworthy, and conversion-focused on desktop and mobile.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href={phoneLink}>
                  Demo booking CTA
                </a>
                <a className="btn btn-secondary" href="#rituals">
                  Explore treatments
                </a>
              </div>

              <div className="hero-stats">
                <article className="stat-card">
                  <strong>5.0</strong>
                  <span>guest rating</span>
                </article>
                <article className="stat-card">
                  <strong>7 days</strong>
                  <span>open weekly</span>
                </article>
                <article className="stat-card">
                  <strong>30% off</strong>
                  <span>first visit offer</span>
                </article>
              </div>
            </div>

            <div className="hero-visual hero-visual-abstract">
              <article className="hero-composition">
                <div className="hero-composition-glow" />
                <div className="hero-composition-grid">
                  <div className="composition-card composition-card-highlight">
                    <span className="note-tag">Premium demo section</span>
                    <h2>Designed to feel polished before a visitor even starts reading.</h2>
                    <p>
                      When the source photos are weak, strong composition and clean hierarchy
                      sell the brand better than stretched low-resolution images.
                    </p>
                  </div>

                  <div className="composition-card">
                    <strong>Warm palette</strong>
                    <span>Luxury without looking cold or generic.</span>
                  </div>

                  <div className="composition-card">
                    <strong>Clear CTA flow</strong>
                    <span>Built to guide users from hero to action.</span>
                  </div>

                  <div className="composition-card">
                    <strong>Mobile-first cleanup</strong>
                    <span>Sharper visual feel with less image compression.</span>
                  </div>
                </div>
                <article className="hero-copy-card">
                  <span className="eyebrow">What this demo shows</span>
                  <ul className="bullet-list">
                    {comforts.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-story">
          <div className="container story-grid">
            <article className="panel panel-soft">
              <span className="eyebrow">About this layout</span>
              <h2>A spa landing page concept that feels slow, polished, and genuinely high-end.</h2>
              <p>
                This demo is built for wellness, beauty, and self-care brands that want a
                warmer and more premium online presence than a generic template can offer.
              </p>
              <p>
                It combines strong visual hierarchy, elegant typography, responsive layout,
                and service-led storytelling that can be adapted to a real business quickly.
              </p>
            </article>

            <article className="panel image-panel">
              <img src={bedsRoom} alt="Luxury spa treatment room demo" />
            </article>
          </div>
        </section>

        <section className="section trust-section">
          <div className="container">
            <div className="trust-strip">
              {highlights.map((item) => (
                <article className="trust-item" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="rituals">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Signature rituals</span>
              <h2>Service cards that make treatments feel elevated and easy to understand.</h2>
              <p>
                This section is meant to present premium treatments in a clean, editorial
                way that feels more boutique than template-based.
              </p>
            </div>

            <div className="ritual-grid">
              {rituals.map((item) => (
                <article className="ritual-card" key={item.title}>
                  <div className="ritual-body">
                    <span className="card-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <ul className="ritual-points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-darkband">
          <div className="container process-layout">
            <div className="process-copy">
              <span className="eyebrow">Inside the structure</span>
              <h2>A premium conversion flow shaped around comfort, trust, and clarity.</h2>
              <p>
                This part shows how a local business site can guide visitors naturally from
                first impression to services, trust, FAQs, and action.
              </p>
            </div>

            <div className="process-grid">
              {process.map((item) => (
                <article className="process-card" key={item.step}>
                  <span className="process-step">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="space">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Inside the visual system</span>
              <h2>A premium atmosphere without depending on weak image assets.</h2>
              <p>
                This section shows how the site can still feel finished and upscale even
                when we reduce low-resolution photography.
              </p>
            </div>

            <div className="atmosphere-grid">
              {atmosphereCards.map((item) => (
                <article className="atmosphere-card" key={item.title}>
                  <span className="card-tag">Premium cue</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-visit" id="visit">
          <div className="container visit-grid">
            <article className="panel panel-soft">
              <span className="eyebrow">Testimonial layout</span>
              <h2>Sample social proof for a premium local business site.</h2>

              <div className="reviews-list">
                {reviews.map((review) => (
                  <article className="review-card" key={review.name}>
                    <div className="review-top">
                      <strong>{review.name}</strong>
                      <span>{review.time}</span>
                    </div>
                    <div className="review-stars">5-star review</div>
                    <p>{review.text}</p>
                  </article>
                ))}
              </div>
            </article>

            <article className="panel panel-visit">
              <span className="eyebrow">Demo contact block</span>
              <h2>Upper East Side, New York, NY</h2>
              <p>
                This contact section is intentionally built like a real local business site,
                but the details here are demo placeholders for portfolio use.
              </p>

              <div className="hours-card">
                {hours.map(([day, time]) => (
                  <div className="hours-row" key={day}>
                    <span>{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>

              <div className="contact-actions">
                <a className="btn btn-primary" href={phoneLink}>
                  Call {phoneLabel}
                </a>
                <a className="btn btn-secondary" href={mapsLink} target="_blank" rel="noreferrer">
                  Open sample map
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="section">
          <div className="container faq-layout">
            <div className="faq-copy">
              <span className="eyebrow">Questions guests ask</span>
              <h2>FAQ sections like this help demos feel complete and client-ready.</h2>
              <p>
                The idea is to show potential clients that the site is not just beautiful,
                but structured like something that could launch for a real business.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <article className={`faq-card${isOpen ? " is-open" : ""}`} key={item.question}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon">{isOpen ? "-" : "+"}</span>
                    </button>
                    {isOpen ? <p className="faq-answer">{item.answer}</p> : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-panel">
              <div className="cta-copy">
                <span className="eyebrow">Portfolio CTA</span>
                <h2>This is the kind of premium local business landing page you can send to potential clients.</h2>
                <p>
                  Clean structure, strong visuals, responsive UI, and premium positioning,
                  all built as a React/Vite demo concept.
                </p>
              </div>

              <div className="cta-actions-panel">
                <a className="btn btn-primary btn-large" href={phoneLink}>
                  Demo booking button
                </a>
                <div className="payment-card">
                  <span className="payment-label">Demo highlights</span>
                  <div className="payment-grid">
                    <span>React</span>
                    <span>Vite</span>
                    <span>Responsive</span>
                    <span>Premium UI</span>
                    <span>Local Business</span>
                    <span>Landing Page</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="spa-footer">
        <div className="container footer-row">
          <div>&copy; {year} Luxury Spa Demo</div>
          <div className="footer-meta">
            <span>Portfolio concept site</span>
            <span>{phoneLabel}</span>
            <span>React/Vite premium landing page demo</span>
          </div>
        </div>
      </footer>

      <div className="mobile-bookbar">
        <a className="btn btn-primary" href={phoneLink}>
          Demo booking CTA
        </a>
      </div>
    </div>
  );
}

export default App;
