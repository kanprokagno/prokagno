import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Lightbulb, Pause, Play } from "lucide-react";

import { ContactSection } from "@/components/contact-section";
import { GlassPanel } from "@/components/editorial/glass-panel";
import { Marquee } from "@/components/editorial/marquee";
import { MediaFrame } from "@/components/editorial/media-frame";
import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { SmartImage } from "@/components/editorial/smart-image";
import { Button } from "@/components/ui/button";
import { siteAssets } from "@/lib/site-assets";
import { souryaPro } from "@/lib/sourya-pro";
import {
  companyPrinciples,
  heroSlides,
  mottoMilestones,
  serviceItems,
  strategyItems,
  trainingHighlights,
} from "@/lib/company-content";
import { cn } from "@/lib/utils";

const capabilityMarquee = [
  "Internet of Things",
  "Drone Technology",
  "Robotics",
  "Applied AI",
  "Data Science",
  "Product Learning",
  "Cyber Security",
  "Enterprise Delivery",
];

function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const activeSlide = heroSlides[activeIndex] ?? heroSlides[0];

  useEffect(() => {
    if (paused || hovered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [paused, hovered]);

  if (!activeSlide) return null;

  function moveSlide(direction: number) {
    setActiveIndex((index) => (index + direction + heroSlides.length) % heroSlides.length);
  }

  return (
    <section
      className="home-hero"
      aria-label="KanProkaGno Innovation Private Limited capabilities"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <div className="site-container home-hero__inner">
        <div className="home-hero__copy">
          <p className="site-eyebrow">Technology · Training · Enterprise</p>
          <h1 className="home-hero__title">
            Engineering possibility into <em>everyday work.</em>
          </h1>
          <p className="home-hero__lead">
            KanProkaGno Innovation Private Limited connects emerging technology, hands-on training,
            and enterprise delivery — turning ambitious ideas into systems people can actually use.
          </p>

          <ul className="home-hero__chips" aria-label="What we bring">
            <li>Made in India hardware</li>
            <li>Hands-on training</li>
            <li>Enterprise delivery</li>
          </ul>

          <div className="home-hero__actions">
            <Button asChild size="lg" className="site-cta">
              <Link to="/" hash="services">
                Explore our services
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="site-cta">
              <Link to="/" hash="contact">
                Talk to our team
              </Link>
            </Button>
          </div>

          <dl className="home-hero__meta">
            <div>
              <dt>Based in</dt>
              <dd>Mangalagiri, Andhra Pradesh</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Agri-tech · Health · Energy · Education</dd>
            </div>
          </dl>
        </div>

        <div className="home-hero__media">
          <div className="home-hero__frame">
            {heroSlides.map((slide, index) => (
              <SmartImage
                key={slide.image}
                className={cn(
                  "home-hero__image",
                  slide.fit === "contain" && "home-hero__image--contain",
                  slide.imageBlend && "home-hero__image--blend",
                )}
                data-active={index === activeIndex}
                src={slide.image}
                alt={index === activeIndex ? slide.imageAlt : ""}
                aria-hidden={index !== activeIndex}
                fallbackLabel={slide.label}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />
            ))}
            <div className="home-hero__frame-grain" aria-hidden="true" />
          </div>

          <GlassPanel className="home-hero__glass">
            <div className="home-hero__glass-top">
              <span className="site-eyebrow">
                Capability {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(heroSlides.length).padStart(2, "0")}
              </span>
              <span className="home-hero__glass-label">{activeSlide.label}</span>
            </div>
            <h2 className="home-hero__glass-title">{activeSlide.title}</h2>
            <p className="home-hero__glass-copy">{activeSlide.description}</p>

            {activeSlide.cta ? (
              <Link className="home-hero__glass-link" to={activeSlide.cta.to}>
                {activeSlide.cta.label}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}

            <div className="home-hero__controls">
              <div className="home-hero__arrows">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Previous capability"
                  onClick={() => moveSlide(-1)}
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next capability"
                  onClick={() => moveSlide(1)}
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={paused ? "Play capability slideshow" : "Pause capability slideshow"}
                  aria-pressed={paused}
                  onClick={() => setPaused((current) => !current)}
                >
                  {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                </Button>
              </div>
              <div className="home-hero__dots" role="group" aria-label="Capability slides">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.label}
                    type="button"
                    className="home-hero__dot"
                    data-active={index === activeIndex}
                    aria-label={`Show ${slide.label}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}

function ProductSpotlight() {
  return (
    <section className="site-section home-product" aria-label="SouryaPro flagship product">
      <div className="site-container home-product__inner">
        <Reveal className="home-product__media">
          <span className="home-product__badge">Flagship · Made in India</span>
          <SmartImage
            className="home-product__image"
            src={souryaPro.image}
            srcSet={`${souryaPro.imageSmall} 420w, ${souryaPro.image} 720w`}
            sizes="(min-width: 1024px) 26rem, 100vw"
            width={souryaPro.imageWidth}
            height={souryaPro.imageHeight}
            alt={souryaPro.imageAlt}
            fallbackLabel="SouryaPro"
            loading="lazy"
            decoding="async"
          />
          <div className="home-product__chips" aria-hidden="true">
            <span>STM32 250 MHz</span>
            <span>ESP32</span>
            <span>32 GPIO</span>
          </div>
        </Reveal>

        <Reveal delay={110} className="home-product__copy">
          <p className="site-eyebrow">Our product</p>
          <h2 className="home-product__title">
            SouryaPro, built for <em>real projects.</em>
          </h2>
          <p className="home-product__lead">
            SouryaPro Board 2.0 pairs a 250 MHz STM32 Cortex-M4 with a dual-core ESP32 — real-time
            control on one side, Wi-Fi and Bluetooth on the other, and 32 GPIO for everything you
            plug in.
          </p>

          <ul className="home-product__list">
            <li>
              <Check size={16} aria-hidden="true" />
              Dual-controller architecture with 32 GPIO
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              8-channel 12-bit ADC and PWM for motion
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              C, C++ and MicroPython — documentation included
            </li>
          </ul>

          <div className="home-product__actions">
            <Button asChild size="lg" className="site-cta">
              <Link to="/products">
                Explore SouryaPro
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="site-cta">
              <Link to="/products" hash="preorder">
                Pre-order
              </Link>
            </Button>
          </div>

          <p className="home-product__note">Pre-orders open · Pricing confirmed on enquiry</p>
        </Reveal>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="site-section" id="about">
      <div className="site-container about-split">
        <Reveal className="about-split__aside">
          <SectionHeader
            eyebrow="About KanProkaGno Innovation Private Limited"
            title={
              <>
                A young company built to make technology <em>useful.</em>
              </>
            }
            description="We nurture enterprise by reinventing technology across Agri-tech, Healthcare, Green Energy, and Education — delivered with agility and a bias for practical outcomes."
          />

          <dl className="about-split__stats">
            <div>
              <dt>Founded</dt>
              <dd>2023</dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>Open-ended solutions</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Enterprise + learning</dd>
            </div>
          </dl>

          <Button asChild variant="outline">
            <Link to="/about">
              More about us
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>

        <div className="about-split__body">
          <div className="about-principles">
            {companyPrinciples.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="about-principle">
                  <span className="about-principle__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="about-principle__icon" aria-hidden="true">
                    <Lightbulb size={17} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.content}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="about-split__media">
            <MediaFrame
              src={siteAssets.team}
              alt="The team at KanProkaGno Innovation Private Limited collaborating on a technology project"
              aspect="16 / 9"
              fallbackLabel="Our team"
            />
            <div className="about-split__caption">
              <span>In practice</span>
              <p>Small, senior teams working close to the problem — and to each other.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MottoSection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = timelineRef.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.style.setProperty("--timeline-progress", "1");
      return;
    }

    let frame = 0;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const travelled = viewport * 0.85 - rect.top;
      const span = rect.height + viewport * 0.55;
      const progress = Math.min(1, Math.max(0, travelled / span));
      node.style.setProperty("--timeline-progress", progress.toFixed(3));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="site-section motto-section" id="motto">
      <div className="site-container">
        <div className="motto-section__head">
          <SectionHeader
            eyebrow="Our motto"
            title={
              <>
                Ideas, brought to <em>life.</em>
              </>
            }
            description="We bring solutions that are efficient, scalable, flexible, feasible, and cost-effective. Five moves take an idea from first spark to working system."
          />
          <p className="motto-section__note">Imagine → Ideate → Innovate → Implement → Integrate</p>
        </div>

        <div className="motto-timeline" ref={timelineRef}>
          <div className="motto-timeline__rail" aria-hidden="true">
            <span className="motto-timeline__fill" />
          </div>
          <ol className="motto-timeline__list">
            {mottoMilestones.map((milestone, index) => (
              <li className="motto-step" key={milestone.title}>
                <span className="motto-step__dot" aria-hidden="true" />
                <span className="motto-step__index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StrategySection() {
  return (
    <section className="site-section strategy-section" id="strategy">
      <div className="site-container strategy-split">
        <div className="strategy-split__aside">
          <SectionHeader
            eyebrow="Our strategy"
            title={
              <>
                Work with <em>emerging</em> technologies.
              </>
            }
            description="We track technology and industry shifts, then apply them to real business needs — deliberately, and at the right moment."
          />
          <p className="strategy-split__note">
            Eleven practice areas. One delivery philosophy: choose the smallest technology that
            solves the whole problem.
          </p>
        </div>

        <ol className="strategy-index">
          {strategyItems.map((item, index) => (
            <li className="strategy-index__item" key={item}>
              <span className="strategy-index__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="strategy-index__name">{item}</span>
              <ArrowUpRight className="strategy-index__arrow" size={15} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TrainingSection() {
  return (
    <section className="site-section training-ink" id="training">
      <div className="site-container">
        <div className="training-ink__head">
          <div>
            <p className="site-eyebrow">Our expertise</p>
            <h2 className="training-ink__title">
              Training that ends with something <em>built.</em>
            </h2>
          </div>
          <div className="training-ink__aside">
            <p>
              Practical, industry-relevant programs in the technologies reshaping work. Every track
              is anchored in a real product outcome, not a slide deck.
            </p>
            <Button asChild variant="footer">
              <Link to="/training">
                Browse programs
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="training-ink__grid">
          {trainingHighlights.map((item, index) => (
            <Reveal key={item.id} delay={index * 90}>
              <article className="training-card">
                <div className="training-card__media">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    fallbackLabel={item.title}
                  />
                  <span className="training-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="training-card__body">
                  <p className="training-card__subtitle">{item.subtitle}</p>
                  <h3>{item.title}</h3>
                  <p className="training-card__copy">{item.description}</p>
                  <Link className="training-card__link" to="/training">
                    Explore programs
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="site-section services-section" id="services">
      <div className="site-container">
        <div className="services-section__head">
          <SectionHeader
            eyebrow="What we offer"
            title={
              <>
                Services for the whole <em>journey.</em>
              </>
            }
            description="From first concept to live product, our services are designed to remove friction between an idea and its outcome."
          />
          <p className="services-section__note">
            Four ways we work — often together, always around a concrete result.
          </p>
        </div>

        <div className="services-list">
          {serviceItems.map((service, index) => (
            <article
              className={cn("service-row", index % 2 === 1 && "service-row--reverse")}
              key={service.title}
            >
              <div className="service-row__media">
                <MediaFrame
                  src={service.image}
                  alt={service.imageAlt}
                  aspect="7 / 5"
                  fallbackLabel={service.title}
                />
              </div>
              <div className="service-row__body">
                <div className="service-row__meta">
                  <span className="service-row__index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="service-row__icon" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.content}</p>
                <Button asChild variant="link" className="service-row__link">
                  <Link to="/" hash="contact">
                    Ask about this service
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="site-container">
        <div className="cta-band__panel">
          <SmartImage
            className="cta-band__bg"
            src={siteAssets.droneHero}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="cta-band__scrim" aria-hidden="true" />
          <GlassPanel className="cta-band__glass">
            <p className="site-eyebrow">Let’s collaborate</p>
            <h2>
              Have an idea worth <em>building?</em>
            </h2>
            <p>
              Tell us where you want to go. We’ll help you find the shortest, most durable path
              there — with technology that earns its place.
            </p>
            <div className="cta-band__actions">
              <Button asChild size="lg" className="site-cta">
                <Link to="/" hash="contact">
                  Start a conversation
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="site-cta">
                <Link to="/products">See our products</Link>
              </Button>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee items={capabilityMarquee} />
      <ProductSpotlight />
      <AboutPreview />
      <MottoSection />
      <StrategySection />
      <TrainingSection />
      <ServicesSection />
      <CtaBand />
      <ContactSection />
    </>
  );
}
