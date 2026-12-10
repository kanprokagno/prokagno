import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Eye,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

import { GlassPanel } from "@/components/editorial/glass-panel";
import { MediaFrame } from "@/components/editorial/media-frame";
import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { Button } from "@/components/ui/button";
import { companyPrinciples } from "@/lib/company-content";
import { siteAssets } from "@/lib/site-assets";
import { souryaPro } from "@/lib/sourya-pro";

const values = [
  {
    title: "Innovation",
    description:
      "We explore new ideas and technologies to create useful, forward-looking solutions.",
    Icon: Sparkles,
  },
  {
    title: "Integrity",
    description: "We build trust through transparency, accountability, and thoughtful decisions.",
    Icon: ShieldCheck,
  },
  {
    title: "Excellence",
    description: "We aim for high-quality work that helps clients reach their goals.",
    Icon: Award,
  },
];

const principleIcons = {
  Vision: Eye,
  Mission: Target,
  Objective: TrendingUp,
  "KanProkaGno Innovation Private Limited": Zap,
} as const;

const showcaseImages = [
  {
    src: siteAssets.iotHero,
    alt: "Connected devices representing Internet of Things solutions",
    label: "Connected systems",
    meta: "IoT & embedded",
  },
  {
    src: siteAssets.droneHero,
    alt: "Drone technology used for aerial work",
    label: "Aerial intelligence",
    meta: "Drone solutions",
  },
  {
    src: siteAssets.designService,
    alt: "A product team planning a digital interface",
    label: "Product delivery",
    meta: "Design · Develop · Deploy",
  },
];

const credentials = [
  { label: "GSTIN", value: "37AAKCK9945K1ZO" },
  { label: "DPIIT", value: "DIPP169455" },
  { label: "MSME", value: "UDYAM-AP-10-0065264" },
  { label: "Based in", value: "Mangalagiri, Andhra Pradesh" },
];

function AboutHero() {
  return (
    <section className="about-page-hero" aria-label="About KanProkaGno Innovation Private Limited">
      <div className="site-container about-page-hero__inner">
        <div className="about-page-hero__copy">
          <p className="site-eyebrow">About KanProkaGno Innovation Private Limited</p>
          <h1 className="about-page-hero__title">
            A dynamic and rapidly emerging <em>force.</em>
          </h1>
          <p className="about-page-hero__lead">
            Founded to innovate and transform, KanProkaGno Innovation Private Limited brings
            technology, education, and enterprise services together — with a bias for work that
            ships.
          </p>

          <div className="about-page-hero__actions">
            <Button asChild size="lg">
              <Link to="/" hash="contact">
                Work with us
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/training">Explore training</Link>
            </Button>
          </div>

          <dl className="about-page-hero__meta">
            <div>
              <dt>Founded</dt>
              <dd>2023</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>Mangalagiri, Andhra Pradesh</dd>
            </div>
          </dl>
        </div>

        <div className="about-page-hero__media">
          <MediaFrame
            src={siteAssets.learningService}
            alt="The team at KanProkaGno Innovation Private Limited collaborating around a shared table"
            aspect="1 / 1.04"
            priority
            fallbackLabel="Our team"
          />
          <GlassPanel className="about-page-hero__glass">
            <p className="site-eyebrow">Company at a glance</p>
            <h2>KanProkaGno Innovation Private Limited</h2>
            <dl>
              <div>
                <dt>Focus</dt>
                <dd>Agri-tech · Health · Energy · Education</dd>
              </div>
              <div>
                <dt>Model</dt>
                <dd>Enterprise services + practical learning</dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>Open-ended, product-led solutions</dd>
              </div>
            </dl>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="site-section about-mission" id="mission">
      <div className="site-container">
        <Reveal>
          <p className="site-eyebrow">Our mission</p>
          <p className="about-mission__statement">
            We deliver exceptional value through <em>innovation</em>, <em>integrity</em>, and{" "}
            <em>excellence</em> — empowering clients with solutions that support growth.
          </p>
        </Reveal>

        <div className="about-values">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 80}>
              <article className="about-value">
                <span className="about-value__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <value.Icon size={18} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandSection() {
  return (
    <section
      className="site-section about-brand"
      id="brand"
      aria-label="The company logo and palette"
    >
      <div className="site-container about-brand__inner">
        <div className="about-brand__logo">
          <img
            className="about-brand__logo-img about-brand__logo-img--full"
            src={siteAssets.logoFull}
            alt="The KanProkaGno logo: a large orange K and a sun inside a bracket, the KAN PROKAGNO wordmark, a globe held in two hands, and the line Skyward Innovations, Grounded in Wellness."
            width={1200}
            height={468}
            decoding="async"
          />
          <img
            className="about-brand__logo-img about-brand__logo-img--light"
            src={siteAssets.logoLight}
            alt=""
            aria-hidden="true"
            width={1200}
            height={468}
            decoding="async"
          />
          <p>The company mark, wordmark, and signature line.</p>
        </div>

        <SectionHeader
          eyebrow="Our identity"
          title={
            <>
              Sun above, roots <em>below.</em>
            </>
          }
          description="The logo carries the whole idea: an orange K and a rising sun for the ambition, a green wordmark for the ground we build for, and a warm brown for the honesty in between. Skyward innovations, grounded in wellness."
        />
      </div>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="site-section principles-section" id="principles">
      <div className="site-container">
        <SectionHeader
          eyebrow="What guides us"
          title={
            <>
              Vision, mission, and the work <em>between.</em>
            </>
          }
          description="Four ideas keep the company pointed in the same direction — from the first conversation to the final delivery."
        />

        <div className="principles-grid">
          {companyPrinciples.map((principle, index) => {
            const Icon = principleIcons[principle.title as keyof typeof principleIcons] ?? Zap;

            return (
              <Reveal key={principle.title} delay={index * 70}>
                <article className="principle-card">
                  <div className="principle-card__top">
                    <span className="principle-card__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="principle-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                  </div>
                  <h3>{principle.title}</h3>
                  <p>{principle.content}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CapabilitySection() {
  return (
    <section className="site-section about-capability-section" id="capability">
      <div className="site-container">
        <SectionHeader
          eyebrow="Our capability"
          title={
            <>
              Hardware we build <em>ourselves.</em>
            </>
          }
          description="Sourya Board 2.0 is our in-house embedded platform — designed in India, documented in full, and ready for classrooms, labs, and field deployments."
        />

        <Link
          to="/products"
          className="about-capability"
          aria-label="Sourya Board 2.0 — open the product page"
        >
          <div className="about-capability__media">
            <span className="about-capability__tag">Flagship hardware</span>
            <img
              src={souryaPro.image}
              srcSet={`${souryaPro.imageSmall} 420w, ${souryaPro.image} 720w`}
              sizes="(min-width: 1024px) 24rem, 70vw"
              alt={souryaPro.imageAlt}
              width={souryaPro.imageWidth}
              height={souryaPro.imageHeight}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-capability__body">
            <p className="site-eyebrow">Flagship board · Made in India</p>
            <h3>Sourya Board 2.0</h3>
            <p className="about-capability__copy">
              A dual-controller development platform that pairs a high-performance STM32 with an
              ESP32 for connectivity. Real-time control on one side, Wi-Fi and Bluetooth on the
              other, and 36 GPIO for everything you plug in.
            </p>

            <ul className="about-capability__stats">
              <li>
                <strong>STM32</strong>
                <span>Cortex-M4 · 250 MHz</span>
              </li>
              <li>
                <strong>ESP32</strong>
                <span>Wi-Fi + Bluetooth</span>
              </li>
              <li>
                <strong>36 GPIO</strong>
                <span>8-channel 12-bit ADC</span>
              </li>
              <li>
                <strong>C / C++</strong>
                <span>MicroPython ready</span>
              </li>
            </ul>

            <span className="about-capability__cta">
              Explore Sourya Board 2.0
              <ArrowRight aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section className="site-section showcase-section" id="work">
      <div className="site-container">
        <div className="showcase-section__head">
          <SectionHeader
            eyebrow="Our work showcase"
            title={
              <>
                Technology in <em>action.</em>
              </>
            }
            description="A glimpse of the fields where our team applies practical technology and training solutions."
          />
          <p className="showcase-section__note">
            From connected devices to aerial systems and product delivery.
          </p>
        </div>

        <div className="showcase-grid">
          {showcaseImages.map((item, index) => (
            <Reveal key={item.label} delay={index * 80} className="showcase-item">
              <MediaFrame src={item.src} alt={item.alt} aspect="4 / 5" fallbackLabel={item.label} />
              <div className="showcase-caption">
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.meta}</p>
                </div>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredentialsBand() {
  return (
    <section className="credentials-band" aria-label="Registrations and credentials">
      <div className="site-container">
        <div className="credentials-band__head">
          <p className="site-eyebrow">Registered &amp; recognised</p>
          <p>Building in the open, with the paperwork to match.</p>
        </div>
        <dl className="credentials-grid">
          {credentials.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function AboutCta() {
  return (
    <section className="about-cta">
      <div className="site-container about-cta__inner">
        <div>
          <p className="site-eyebrow">Let’s collaborate</p>
          <h2>
            Ready to work with <em>us?</em>
          </h2>
          <p>
            Tell us what you’re building. We’ll help you find the shortest path to something useful.
          </p>
        </div>
        <div className="about-cta__actions">
          <Button asChild size="lg">
            <Link to="/" hash="contact">
              Get in touch
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/products">See our products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <BrandSection />
      <PrinciplesSection />
      <CapabilitySection />
      <ShowcaseSection />
      <CredentialsBand />
      <AboutCta />
    </>
  );
}
