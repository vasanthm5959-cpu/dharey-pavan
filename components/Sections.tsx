import type { ReactNode } from "react";
import Logo from "./Logo";
import Rotator from "./Rotator";
import ContactForm from "./ContactForm";
import {
  ABOUT,
  APPROACH,
  CONTACT,
  CTA,
  HERO,
  INDUSTRIES,
  MARQUEE,
  NAV,
  SERVICES,
  SITE,
  TRUST,
  WHY,
} from "@/lib/site";

const ICONS: Record<string, ReactNode> = {
  software: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9H7z" />,
  automation: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />,
  security: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" />,
  data: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  managed: <path d="M4 6h16v10H4zM8 20h8M12 16v4" />,
};

function Icon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="26"
      height="26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[id]}
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />
      <div className="orb orb-c" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1>
            {HERO.before} <Rotator /> <span className="h1-rest">{HERO.after}</span>
          </h1>
          <p className="lead">{HERO.lead}</p>
          <div className="cta-row">
            <a className="btn btn-primary" href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
            </a>
            <a className="btn btn-ghost" href={HERO.secondaryCta.href}>
              {HERO.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="tilt" data-tilt>
            <div className="pipeline">
              <div className="pl-bar">
                <i /> <i /> <i />
                <span>deploy-pipeline</span>
              </div>
              <ol className="pl-steps">
                {["Code", "Build", "Test", "Secure", "Deploy"].map((s, i) => (
                  <li key={s} style={{ ["--i" as string]: i }}>
                    <span className="dot" />
                    <span>{s}</span>
                    <span className="ok">passed</span>
                  </li>
                ))}
              </ol>
              <div className="pl-line">
                <span />
              </div>
            </div>
            <div className="float f1">
              <b>Cloud</b>
              <small>Scalable &amp; resilient</small>
            </div>
            <div className="float f2">
              <b>Automation</b>
              <small>Less manual work</small>
            </div>
            <div className="float f3">
              <b>Security</b>
              <small>Safe by default</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <section className="trust" aria-label="Why teams work with us">
      <div className="wrap trust-grid">
        {TRUST.map((t) => (
          <div key={t.title} className="trust-item">
            <b>{t.title}</b>
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {MARQUEE.map((m) => (
        <li key={m}>
          <span className="star" aria-hidden="true">
            ✦
          </span>
          {m}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-label="Our services">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function Head({ eyebrow, title, text, light }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`sec-head reveal${light ? " on-dark" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="sec-text">{text}</p>}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="sec paper">
      <div className="wrap">
        <Head
          eyebrow="Services"
          title="Everything your technology needs, under one roof"
          text="From a first prototype to day-to-day support, we cover the full lifecycle."
        />
        <div className="cards">
          {SERVICES.map((s, i) => (
            <article key={s.id} className="card spot reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
              <div className="card-icon">
                <Icon id={s.id} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="sec forest">
      <div className="wrap">
        <Head
          light
          eyebrow="Approach"
          title="A clear path from idea to launch"
          text="Four simple stages keep every project predictable."
        />
        <ol className="steps">
          {APPROACH.map((a, i) => (
            <li key={a.step} className="step reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="step-no">{a.step}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why" className="sec paper">
      <div className="wrap why-grid">
        <div>
          <Head eyebrow="Why us" title={WHY.title} />
          <ul className="why-list">
            {WHY.points.map((p, i) => (
              <li key={p.title} className="reveal" style={{ ["--d" as string]: `${i * 60}ms` }}>
                <span className="tick" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="tech reveal">
          <h3>{WHY.techTitle}</h3>
          <ul className="chips">
            {WHY.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="sec paper alt">
      <div className="wrap">
        <Head eyebrow="Industries" title="Experience that fits your sector" />
        <div className="cards cards-3">
          {INDUSTRIES.map((s, i) => (
            <article key={s.title} className="card card-flat spot reveal" style={{ ["--d" as string]: `${i * 50}ms` }}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="sec paper">
      <div className="wrap about-grid">
        <Head eyebrow="About" title={ABOUT.title} />
        <div className="about-body reveal">
          {ABOUT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="orb orb-b" aria-hidden="true" />
      <div className="wrap cta-inner reveal">
        <div>
          <h2 id="cta-title">{CTA.title}</h2>
          <p>{CTA.text}</p>
        </div>
        <a className="btn btn-dark" href={CTA.href}>
          {CTA.label}
        </a>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="sec paper">
      <div className="wrap contact-grid">
        <div className="reveal">
          <p className="eyebrow">Contact</p>
          <h2>{CONTACT.title}</h2>
          <p className="sec-text">{CONTACT.text}</p>
          <dl className="contact-list">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                <address>{SITE.address.full}</address>
              </dd>
            </div>
          </dl>
        </div>
        <div className="form-card reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="footer-text">{SITE.tagline}.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-nav">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <address>{SITE.address.full}</address>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <small>© {new Date().getFullYear()} PS Technology Solutions. All rights reserved.</small>
      </div>
    </footer>
  );
}
