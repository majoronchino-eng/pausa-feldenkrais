'use client';

import { startTransition, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { hiddenResources } from './resourceData';
import { siteContent } from './siteContent';

const initialContactForm = {
  name: '',
  email: '',
  message: '',
};

const initialEventForm = {
  name: '',
  email: '',
  event: '',
  message: '',
};

export default function MainSite() {
  const [language, setLanguage] = useState('es');
  const copy = siteContent[language];
  const [benefitIndex, setBenefitIndex] = useState(0);
  const [contactForm, setContactForm] = useState(initialContactForm);
  const [eventForm, setEventForm] = useState(initialEventForm);
  const [contactState, setContactState] = useState({ status: 'idle', message: '' });
  const [eventState, setEventState] = useState({ status: 'idle', message: '' });
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || '';
  const workshopFormRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage) {
    startTransition(() => setLanguage(nextLanguage));
  }

  function jumpToWorkshopForm(presetEvent) {
    setEventState({ status: 'idle', message: '' });
    setEventForm((current) => ({
      ...current,
      event: presetEvent || current.event,
    }));

    workshopFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function submitForm(type, payload) {
    const response = await fetch('/api/forms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type, payload }),
    });

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.message || 'Unable to submit form.');
    }

    if (result.mode === 'fallback' && result.preferredAction === 'mailto' && result.mailtoUrl) {
      window.location.href = result.mailtoUrl;
    } else if (result.mode === 'fallback' && result.whatsappUrl) {
      window.open(result.whatsappUrl, '_blank');
    } else if (result.mode === 'fallback' && result.mailtoUrl) {
      window.location.href = result.mailtoUrl;
    }

    return result;
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactState({ status: 'loading', message: '' });

    try {
      await submitForm('contact', {
        nombre: contactForm.name,
        email: contactForm.email,
        mensaje: contactForm.message,
      });

      setContactState({ status: 'success', message: copy.contact.success });
      setContactForm(initialContactForm);
    } catch (error) {
      setContactState({ status: 'error', message: error.message });
    }
  }

  async function handleEventSubmit(event) {
    event.preventDefault();
    setEventState({ status: 'loading', message: '' });

    try {
      await submitForm('event', {
        nombre: eventForm.name,
        email: eventForm.email,
        evento: eventForm.event,
        mensaje: eventForm.message,
      });

      setEventState({ status: 'success', message: copy.workshops.success });
      setEventForm(initialEventForm);
    } catch (error) {
      setEventState({ status: 'error', message: error.message });
    }
  }

  return (
    <div className="site-shell">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <header className="topbar">
        <a className="brand" href="#inicio">
          <span className="brand-mark">PF</span>
          <span className="brand-copy">
            <span className="brand-title">{copy.brand.title}</span>
            <span className="brand-names">{copy.brand.names}</span>
          </span>
        </a>

        <nav className="nav">
          {copy.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <LanguageSwitcher
            language={language}
            languageLabel={copy.languageLabel}
            onLanguageChange={changeLanguage}
          />
        </div>
      </header>

      <main>
        <section className="hero section" id="inicio">
          <aside className="hero-banner-panel">
            <img className="hero-image" src={copy.hero.image} alt={copy.hero.title} />
          </aside>

          <div className="hero-copy hero-copy-single">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="hero-description">{copy.hero.description}</p>
            <p className="hero-secondary">{copy.hero.secondary}</p>
          </div>
        </section>

        <SectionBreak image={copy.sectionBreaks[0]} />
        <AboutSection id="sobre-marcela" copy={copy.about} />

        <SectionBreak image={copy.sectionBreaks[1]} />
        <section className="section" id="que-ofrece">
          <div className="section-heading">
            <p className="section-kicker">{copy.offers.kicker}</p>
            <h2>{copy.offers.title}</h2>
          </div>

          <div className="offer-grid">
            {copy.offers.items.map((item) => (
              <article key={item.title} className="offer-card">
                <img className="offer-card-image" src={item.image} alt={item.title} />
                <p className="portal-badge">{item.note}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <SectionBreak image={copy.sectionBreaks[2]} />
        <section className="section" id="beneficios">
          <div className="section-heading">
            <p className="section-kicker">{copy.benefits.kicker}</p>
            <h2>{copy.benefits.title}</h2>
          </div>

          <BenefitsSlider
            copy={copy.benefits}
            activeIndex={benefitIndex}
            onPrevious={() =>
              setBenefitIndex((current) =>
                current === 0 ? copy.benefits.slides.length - 1 : current - 1,
              )
            }
            onNext={() =>
              setBenefitIndex((current) =>
                current === copy.benefits.slides.length - 1 ? 0 : current + 1,
              )
            }
            onSelect={setBenefitIndex}
          />
        </section>

        <section className="section" id="testimonios">
          <div className="section-heading">
            <p className="section-kicker">{copy.testimonials.kicker}</p>
            <h2>{copy.testimonials.title}</h2>
          </div>

          <article className="text-panel">
            <p>{copy.testimonials.note}</p>
          </article>
        </section>

        <SectionBreak image={copy.sectionBreaks[3]} />
        <section className="section section-flow" id="talleres">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">{copy.workshops.kicker}</p>
            <h2>{copy.workshops.title}</h2>
          </div>

          <div className="section-heading section-heading-wide section-heading-tight">
            <h3 className="workshops-subtitle">{copy.workshops.currentTitle}</h3>
          </div>

          <div className="content-grid-two workshops-layout">
            <article className="section-panel workshops-panel">
              <div className="workshop-cards">
                {copy.workshops.cards.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className="workshop-card"
                    onClick={() => jumpToWorkshopForm(item.value)}
                  >
                    <img className="workshop-card-image" src={item.image} alt={item.title} />
                    <div className="workshop-card-copy">
                      <p className="portal-badge">{item.note}</p>
                      <h3>{item.title}</h3>
                    </div>
                  </button>
                ))}
              </div>
            </article>

            <div className="workshops-side">
              <div className="workshop-actions">
                {copy.workshops.quickActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    className="secondary-button workshop-action-button"
                    onClick={() => jumpToWorkshopForm(action.value)}
                  >
                    {action.label}
                  </button>
                ))}
              </div>

              <form className="glass-form" onSubmit={handleEventSubmit} ref={workshopFormRef}>
              <p className="form-kicker">{copy.workshops.formTitle}</p>

              <label>
                {copy.workshops.formFields.name}
                <input
                  required
                  value={eventForm.name}
                  onChange={(event) => {
                    setEventState({ status: 'idle', message: '' });
                    setEventForm({ ...eventForm, name: event.target.value });
                  }}
                />
              </label>

              <label>
                {copy.workshops.formFields.email}
                <input
                  type="email"
                  required
                  value={eventForm.email}
                  onChange={(event) => {
                    setEventState({ status: 'idle', message: '' });
                    setEventForm({ ...eventForm, email: event.target.value });
                  }}
                />
              </label>

              <label>
                {copy.workshops.formFields.event}
                <input
                  required
                  value={eventForm.event}
                  onChange={(event) => {
                    setEventState({ status: 'idle', message: '' });
                    setEventForm({ ...eventForm, event: event.target.value });
                  }}
                />
              </label>

              <label>
                {copy.workshops.formFields.message}
                <textarea
                  rows="4"
                  value={eventForm.message}
                  onChange={(event) => {
                    setEventState({ status: 'idle', message: '' });
                    setEventForm({ ...eventForm, message: event.target.value });
                  }}
                />
              </label>

              <button className="primary-button form-button" type="submit">
                {eventState.status === 'loading'
                  ? 'Enviando...'
                  : copy.workshops.formFields.submit}
              </button>

                <FormState state={eventState} />
              </form>
            </div>
          </div>
        </section>

        <section className="section section-flow" id="contacto">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">{copy.contact.kicker}</p>
            <h2>{copy.contact.title}</h2>
          </div>

          <div className="contact-actions-stack">
            <div className="contact-top-action">
              <a
                className="secondary-button"
                href={copy.whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                {copy.contact.whatsappLabel}
              </a>

              {calendlyUrl ? (
                <a className="ghost-button" href={calendlyUrl} target="_blank" rel="noreferrer">
                  {copy.contact.calendlyButton}
                </a>
              ) : (
                <button type="button" className="ghost-button disabled-button" disabled>
                  {copy.contact.calendlyButton}
                </button>
              )}
            </div>

            <form className="glass-form contact-form-wide" onSubmit={handleContactSubmit}>
            <p className="form-kicker">{copy.contact.formTitle}</p>

            <label>
              {copy.contact.formFields.name}
              <input
                required
                value={contactForm.name}
                onChange={(event) => {
                  setContactState({ status: 'idle', message: '' });
                  setContactForm({ ...contactForm, name: event.target.value });
                }}
              />
            </label>

            <label>
              {copy.contact.formFields.email}
              <input
                type="email"
                value={contactForm.email}
                onChange={(event) => {
                  setContactState({ status: 'idle', message: '' });
                  setContactForm({ ...contactForm, email: event.target.value });
                }}
              />
            </label>

            <label>
              {copy.contact.formFields.message}
              <textarea
                rows="5"
                required
                value={contactForm.message}
                onChange={(event) => {
                  setContactState({ status: 'idle', message: '' });
                  setContactForm({ ...contactForm, message: event.target.value });
                }}
              />
            </label>

            <button className="primary-button form-button" type="submit">
              {contactState.status === 'loading'
                ? 'Enviando...'
                : copy.contact.formFields.submit}
            </button>

              <FormState state={contactState} />
            </form>
          </div>
        </section>

        <SectionBreak image={copy.sectionBreaks[4]} />
        <section className="section section-flow" id="acceso-alumnos">
          <div className="section-heading section-heading-wide">
            <p className="section-kicker">{copy.students.kicker}</p>
            <h2>{copy.students.title}</h2>
            <p>{copy.students.text}</p>
          </div>

          <article className="students-panel">
            <div className="students-panel-copy">
              {copy.students.points.map((point) => (
                <article key={point} className="feature-row feature-row-soft">
                  <span className="feature-bullet" />
                  <p>{point}</p>
                </article>
              ))}
            </div>

            <div className="students-panel-actions">
              <Link className="primary-button" href="/contenido-privado">
                {copy.students.button}
              </Link>
            </div>
          </article>
        </section>

      </main>

      <footer className="footer footer-extended">
        <div className="footer-showcase">
          <div className="footer-showcase-main">
            <article className="contact-meta-card">
              <p className="portal-badge">{copy.endSection.venuesLabel}</p>
              <div className="contact-meta-locations">
                {copy.contact.locations.map((location) => (
                  <span key={location} className="contact-meta-pill">
                    {location}
                  </span>
                ))}
              </div>
            </article>

            <p className="footer-contact-line">
              <span>{copy.endSection.contactLabel}</span> {copy.endSection.contactValue}
            </p>
          </div>

          <div className="footer-gallery">
            <img
              className="footer-gallery-image footer-gallery-portrait"
              src={copy.endSection.portraitImage}
              alt="Angie y Marce"
            />
            <img
              className="footer-gallery-image footer-gallery-signature"
              src={copy.endSection.signatureImage}
              alt="Pausa Feldenkrais"
            />
          </div>
        </div>

        <p>{copy.footer}</p>
      </footer>
    </div>
  );
}

export function HiddenPageContent() {
  const [language, setLanguage] = useState('es');
  const copy = siteContent[language].hiddenRoute;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage) {
    startTransition(() => setLanguage(nextLanguage));
  }

  return (
    <div className="portal-shell">
      <div className="portal-header">
        <p className="portal-badge">{copy.badge}</p>
        <div className="topbar-actions">
          <LanguageSwitcher
            language={language}
            languageLabel="Language switcher"
            onLanguageChange={changeLanguage}
          />
          <Link className="ghost-button" href="/">
            {copy.back}
          </Link>
        </div>
      </div>

      <section className="portal-hero">
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
      </section>

      <section className="resource-layout">
        <article className="resource-panel">
          <p className="section-kicker">Audio</p>
          <h2>{hiddenResources.audio.title}</h2>
          <p>{hiddenResources.audio.description}</p>
          <audio controls className="media-control">
            <source src={hiddenResources.audio.src} type="audio/wav" />
          </audio>
        </article>

        {hiddenResources.libraries.map((group) => (
          <article key={group.title} className="resource-panel">
            <p className="section-kicker">{group.title}</p>
            <div className="download-list">
              {group.items.map((item) => (
                <a key={item.href} className="download-link" href={item.href} target="_blank">
                  {item.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export function PrivateContentPageContent({ initialUnlocked = false }) {
  const [language, setLanguage] = useState('es');
  const [accessCode, setAccessCode] = useState('');
  const [unlocked, setUnlocked] = useState(initialUnlocked);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const copy = siteContent[language].privateRoute;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage) {
    startTransition(() => setLanguage(nextLanguage));
  }

  async function handleUnlock(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/private-access', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: accessCode }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.message || copy.gateError);
      }

      setUnlocked(true);
      setAccessCode('');
    } catch (submitError) {
      setUnlocked(false);
      setError(submitError.message || copy.gateError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="portal-shell">
      <div className="portal-header">
        <p className="portal-badge">{copy.badge}</p>
        <div className="topbar-actions">
          <LanguageSwitcher
            language={language}
            languageLabel="Language switcher"
            onLanguageChange={changeLanguage}
          />
          <Link className="ghost-button" href="/">
            {copy.back}
          </Link>
        </div>
      </div>

      <section className="portal-hero">
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
      </section>

      {!unlocked ? (
        <form className="glass-form narrow-form" onSubmit={handleUnlock}>
          <p className="form-kicker">{copy.gateTitle}</p>
          <p>{copy.gateText}</p>
          <label>
            {copy.gateLabel}
            <input value={accessCode} onChange={(event) => setAccessCode(event.target.value)} />
          </label>
          <button className="primary-button form-button" type="submit">
            {isSubmitting ? 'Ingresando...' : copy.gateButton}
          </button>
          {error ? <p className="error-text">{error}</p> : null}
        </form>
      ) : (
        <section className="portal-grid">
          {copy.sections.map((item) => (
            <article key={item.title} className="portal-card">
              <p className="portal-badge">{copy.sectionsTitle}</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <Link className="download-link" href={item.href}>
                Abrir
              </Link>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export function GuidePageContent() {
  const [language, setLanguage] = useState('es');
  const copy = siteContent[language].guideRoute;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage) {
    startTransition(() => setLanguage(nextLanguage));
  }

  return (
    <div className="portal-shell">
      <div className="portal-header">
        <p className="portal-badge">{copy.badge}</p>
        <div className="topbar-actions">
          <LanguageSwitcher
            language={language}
            languageLabel="Language switcher"
            onLanguageChange={changeLanguage}
          />
          <Link className="ghost-button" href="/">
            {copy.back}
          </Link>
        </div>
      </div>

      <section className="portal-hero">
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
      </section>

      <section className="portal-grid">
        {copy.items.map((item, index) => (
          <article key={item.title} className="portal-card">
            <p className="portal-badge">{item.note}</p>
            <h2>{item.title}</h2>
            <a className="download-link" href={hiddenResources.libraries[1].items[index]?.href || '/'} target="_blank">
              Abrir instructivo
            </a>
          </article>
        ))}
      </section>
    </div>
  );
}

export function StorePageContent() {
  const [language, setLanguage] = useState('es');
  const [region, setRegion] = useState('Argentina');
  const copy = siteContent[language].storeRoute;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(nextLanguage) {
    startTransition(() => setLanguage(nextLanguage));
  }

  return (
    <div className="portal-shell">
      <div className="portal-header">
        <p className="portal-badge">{copy.badge}</p>
        <div className="topbar-actions">
          <LanguageSwitcher
            language={language}
            languageLabel="Language switcher"
            onLanguageChange={changeLanguage}
          />
          <Link className="ghost-button" href="/">
            {copy.back}
          </Link>
        </div>
      </div>

      <section className="portal-hero">
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
      </section>

      <section className="resource-layout">
        <article className="resource-panel">
          <p className="section-kicker">Región</p>
          <label className="region-label">
            <select value={region} onChange={(event) => setRegion(event.target.value)}>
              {copy.regions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <a className="download-link" href="/resources/private/comprobante.txt" target="_blank">
            Abrir comprobante
          </a>
        </article>

        {copy.cards.map((item) => (
          <article key={item.title} className="resource-panel">
            <p className="section-kicker">{item.note}</p>
            <h2>{item.title}</h2>
            <p>{region}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function AboutSection({ id, copy }) {
  return (
    <section className="section section-flow" id={id}>
      <div className="section-heading section-heading-wide">
        <p className="section-kicker">{copy.kicker}</p>
        <h2>{copy.title}</h2>
      </div>

      <article className="about-note">
        <p>{copy.introNote}</p>
      </article>

      <div className="about-members">
        {copy.members.map((member) => (
          <article key={member.name} className="about-band about-band-member">
            <div className="about-band-media">
              <img className="about-band-image" src={member.image} alt={member.name} />
            </div>
            <div className="about-band-copy">
              <h3>{member.name}</h3>
              {member.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SectionBreak({ image }) {
  return (
    <div className="section-break" aria-hidden="true">
      <img className="section-break-image" src={image} alt="" />
    </div>
  );
}

function BenefitsSlider({ copy, activeIndex, onPrevious, onNext, onSelect }) {
  const activeSlide = copy.slides[activeIndex];

  return (
    <div className="benefits-slider">
      <article className="benefits-stage">
        <img className="benefits-stage-image" src={activeSlide.image} alt={activeSlide.title} />
        <div className="benefits-stage-overlay" />

        <button
          className="benefits-arrow benefits-arrow-left"
          type="button"
          onClick={onPrevious}
          aria-label="Slide anterior"
        >
          ‹
        </button>

        <div className="benefits-stage-card">
          <p className="benefit-panel-kicker">{copy.kicker}</p>
          <h3>{activeSlide.title}</h3>
          <div className="benefits-points">
            {activeSlide.points.map((point) => (
              <p key={point}>{point}</p>
            ))}
          </div>
        </div>

        <button
          className="benefits-arrow benefits-arrow-right"
          type="button"
          onClick={onNext}
          aria-label="Slide siguiente"
        >
          ›
        </button>
      </article>

      <div className="benefits-dots" aria-label="Selector de slides">
        {copy.slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={index === activeIndex ? 'benefits-dot active' : 'benefits-dot'}
            onClick={() => onSelect(index)}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function FormState({ state }) {
  if (state.status === 'success') {
    return <p className="success-text">{state.message}</p>;
  }

  if (state.status === 'error') {
    return <p className="error-text">{state.message}</p>;
  }

  return null;
}

function LanguageSwitcher({ language, languageLabel, onLanguageChange }) {
  return (
    <div className="language-switcher" aria-label={languageLabel}>
      <button
        type="button"
        className={language === 'es' ? 'active' : ''}
        onClick={() => onLanguageChange('es')}
      >
        ES
      </button>
      <button
        type="button"
        className={language === 'en' ? 'active' : ''}
        onClick={() => onLanguageChange('en')}
      >
        EN
      </button>
    </div>
  );
}
