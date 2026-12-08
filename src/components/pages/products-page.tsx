import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bluetooth,
  Bot,
  Brain,
  Check,
  CircuitBoard,
  Code2,
  Cog,
  Cpu,
  Factory,
  Fan,
  FileText,
  Gauge,
  GraduationCap,
  Layers,
  MapPin,
  MemoryStick,
  Monitor,
  MoreHorizontal,
  PlugZap,
  Power,
  Radar,
  Radio,
  ScanLine,
  ShieldCheck,
  Signal,
  Sprout,
  Tablet,
  Thermometer,
  ToggleLeft,
  Usb,
  Waves,
  Wifi,
} from "lucide-react";

import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { PreorderForm } from "@/components/preorder-form";
import { Button } from "@/components/ui/button";
import { souryaPro } from "@/lib/sourya-pro";

const featureIcons = {
  cpu: Cpu,
  performance: Gauge,
  wifi: Wifi,
  io: CircuitBoard,
  adc: Activity,
  pwm: Waves,
  usb: Usb,
  power: PlugZap,
  protection: ShieldCheck,
  switches: ToggleLeft,
  code: Code2,
  design: Layers,
} as const;

const applicationIcons = {
  robotics: Bot,
  iot: Wifi,
  industrial: Factory,
  ai: Brain,
  education: GraduationCap,
  smart: Sprout,
} as const;

const moduleIcons = {
  ultrasonic: Radar,
  ir: ScanLine,
  oled: Monitor,
  lcd: Tablet,
  gps: MapPin,
  gsm: Signal,
  bluetooth: Bluetooth,
  wifi: Wifi,
  relay: Power,
  servo: Gauge,
  motor: Cog,
  stepper: Fan,
  temperature: Thermometer,
  rfid: Radio,
  sdcard: MemoryStick,
  more: MoreHorizontal,
} as const;

const orderSteps = [
  {
    title: "Reserve your board",
    description: "Tell us how many SouryaPro boards you need and what you plan to build with them.",
  },
  {
    title: "Confirm the details",
    description:
      "We confirm configuration, quantity, pricing, and delivery timelines before anything is committed.",
  },
  {
    title: "Ship and support",
    description:
      "Your board arrives with documentation, setup support, and a direct line back to the team.",
  },
];

function ShopHero() {
  return (
    <section className="shop-hero" aria-label="Shop and flagship hardware">
      <div className="site-container shop-hero__inner">
        <div className="shop-hero__copy">
          <p className="site-eyebrow">Shop · Flagship hardware</p>
          <h1 className="shop-hero__title">
            SouryaPro is <em>ready to build.</em>
          </h1>
          <p className="shop-hero__lead">
            Sourya Board 2.0 pairs a 250 MHz STM32 Cortex-M4 with a dual-core ESP32 — real-time
            control, Wi-Fi and Bluetooth, and 36 GPIO on one leaf-shaped board. Open for pre-order.
          </p>

          <div className="shop-hero__actions">
            <Button asChild size="lg" className="site-cta">
              <a href="#souryapro">
                Explore SouryaPro
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="site-cta">
              <a href="#preorder">Pre-order</a>
            </Button>
          </div>
        </div>

        <div className="shop-hero__aside">
          <div className="site-board">
            <p className="site-eyebrow">Release board</p>
            <dl>
              <div>
                <dt>Flagship</dt>
                <dd>SouryaPro · Sourya Board 2.0</dd>
              </div>
              <div>
                <dt>Controllers</dt>
                <dd>STM32 Cortex-M4 + ESP32</dd>
              </div>
              <div>
                <dt>I/O</dt>
                <dd>36 GPIO · 3.3 V logic</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-orders open</dd>
              </div>
            </dl>
            <p className="site-board__note">
              Pricing is confirmed on enquiry while the store is in preview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopJumpNav() {
  return (
    <nav className="shop-jump" aria-label="On this page">
      <div className="site-container shop-jump__inner">
        <a href="#souryapro">Overview</a>
        <a href="#souryapro-specs">Specifications</a>
        <a href="#souryapro-features">Features</a>
        <a href="#souryapro-modules">Modules</a>
        <a href="#souryapro-variants">Variants</a>
        <a href="#preorder">Pre-order</a>
        <a href="#souryapro-docs">Documentation</a>
      </div>
    </nav>
  );
}

function SouryaHero() {
  return (
    <section className="site-section leaf-hero" id="souryapro" aria-label="SouryaPro">
      <div className="site-container leaf-hero__inner">
        <Reveal className="leaf-hero__copy">
          <p className="site-eyebrow">Sourya Board 2.0 · Flagship</p>
          <h2 className="leaf-hero__title">
            Two processors. <em>One board.</em>
          </h2>
          <p className="leaf-hero__lead">
            A next-generation embedded platform for students, researchers, and industry. The STM32
            Cortex-M4 runs real-time control and peripherals while the ESP32 handles Wi-Fi,
            Bluetooth, and cloud communication — so one board covers the whole build.
          </p>

          <dl className="leaf-hero__stats">
            {souryaPro.stats.map((stat) => (
              <div className="leaf-hero__stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  <span>{stat.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="leaf-hero__actions">
            <Button asChild size="lg" className="site-cta">
              <a href="#preorder">
                Pre-order SouryaPro
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="site-cta">
              <a href="#souryapro-specs">View specifications</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="leaf-hero__media">
          <span className="leaf-hero__badge">Made in India</span>
          <img
            src={souryaPro.image}
            srcSet={`${souryaPro.imageSmall} 480w, ${souryaPro.image} 720w`}
            sizes="(min-width: 1024px) 30rem, 80vw"
            alt={souryaPro.imageAlt}
            width={souryaPro.imageWidth}
            height={souryaPro.imageHeight}
            loading="eager"
            decoding="async"
          />
          <p className="leaf-hero__caption">SouryaPro · Sourya Board 2.0</p>
        </Reveal>
      </div>
    </section>
  );
}

function SouryaSpecs() {
  return (
    <section className="site-section leaf-specs" id="souryapro-specs">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Technical specifications"
            title={
              <>
                Built for the <em>bench.</em>
              </>
            }
            description="Two processors, a full set of buses, and power options that survive real project hardware — not just a breadboard."
          />
          <p className="shop-section-note">Board-level detail · Sourya Board 2.0</p>
        </div>

        <div className="leaf-specs__grid">
          {souryaPro.specs.map((group, index) => (
            <Reveal key={group.title} delay={index * 60} className="leaf-spec">
              <h3>{group.title}</h3>
              <dl>
                {group.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SouryaFeatures() {
  return (
    <section
      className="site-section leaf-features"
      id="souryapro-features"
      aria-label="SouryaPro features"
    >
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="On-board features"
            title={
              <>
                Small board. <em>Long list.</em>
              </>
            }
            description="Wireless, power, expansion, and protection are part of the board — so the project starts at the idea, not the wiring."
          />
          <p className="shop-section-note">Included on every SouryaPro board</p>
        </div>

        <div className="leaf-features__grid">
          {souryaPro.features.map((feature, index) => {
            const Icon = featureIcons[feature.icon as keyof typeof featureIcons] ?? Cpu;

            return (
              <Reveal key={feature.title} delay={(index % 4) * 60} className="leaf-feature">
                <span className="leaf-feature__icon">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SouryaModules() {
  return (
    <section
      className="site-section leaf-modules"
      id="souryapro-modules"
      aria-label="Supported modules and programming"
    >
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Supported modules & interfaces"
            title={
              <>
                Everything plugs <em>in.</em>
              </>
            }
            description="Standard 3.3 V headers and shared buses cover the sensors, displays, radios, and motors most projects need — no adapter board required."
          />
          <p className="shop-section-note">15+ modules · And more</p>
        </div>

        <div className="leaf-modules__grid">
          {souryaPro.modules.map((module, index) => {
            const Icon = moduleIcons[module.icon as keyof typeof moduleIcons] ?? Cpu;

            return (
              <Reveal key={module.label} delay={(index % 4) * 50} className="leaf-module">
                <span className="leaf-module__icon">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>{module.label}</span>
              </Reveal>
            );
          })}
        </div>

        <div className="leaf-programming">
          <div className="leaf-programming__copy">
            <p className="site-eyebrow">Programming support</p>
            <h3>
              Write it in <em>C, C++ or MicroPython.</em>
            </h3>
            <p>
              Build embedded, robotics, and IoT applications in the language that fits the project —
              start simple, then move closer to the hardware when you need the headroom.
            </p>
          </div>
          <ul className="leaf-programming__list">
            {souryaPro.programming.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SouryaVariants({ onSelect }: { onSelect: (variant: string) => void }) {
  return (
    <section className="site-section leaf-variants" id="souryapro-variants">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Pre-order"
            title={
              <>
                Choose your <em>board.</em>
              </>
            }
            description="One flagship board, plus classroom bundles and custom integration routes for teams that need more."
          />
          <p className="shop-section-note">Price confirmed on enquiry · Pre-order batch</p>
        </div>

        <div className="leaf-variants__grid">
          {souryaPro.variants.map((variant, index) => (
            <Reveal
              key={variant.name}
              delay={index * 70}
              className={`leaf-variant${variant.featured ? " leaf-variant--featured" : ""}`}
            >
              {variant.badge ? <span className="leaf-variant__badge">{variant.badge}</span> : null}
              <h3>{variant.name}</h3>
              <p className="leaf-variant__price">{variant.priceNote}</p>

              <ul>
                {variant.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="leaf-variant__actions">
                <Button
                  asChild
                  variant={variant.featured ? "default" : "outline"}
                  className="w-full site-cta"
                >
                  <a
                    href="#preorder"
                    onClick={() => onSelect(variant.name)}
                    aria-label={`${variant.cta} — ${variant.name}`}
                  >
                    {variant.cta}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SouryaApplications() {
  return (
    <section className="site-section leaf-applications" aria-label="SouryaPro applications">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Applications"
            title={
              <>
                From the classroom to the <em>field.</em>
              </>
            }
            description="The same board scales from a first blinking LED to a deployed sensor network — with the processing and connectivity to match."
          />
          <p className="shop-section-note">Six places teams put SouryaPro to work</p>
        </div>

        <div className="leaf-applications__grid">
          {souryaPro.applications.map((application, index) => {
            const Icon =
              applicationIcons[application.icon as keyof typeof applicationIcons] ?? CircuitBoard;

            return (
              <Reveal key={application.title} delay={(index % 3) * 60} className="leaf-application">
                <span className="leaf-application__icon">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3>{application.title}</h3>
                <p>{application.description}</p>
                <div className="leaf-application__tags">
                  {application.examples.map((example) => (
                    <span key={example}>{example}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SouryaResources() {
  return (
    <section
      className="site-section leaf-resources"
      id="souryapro-docs"
      aria-label="SouryaPro documentation"
    >
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Documentation"
            title={
              <>
                Start with the <em>guides.</em>
              </>
            }
            description="Setup notes, interfacing walkthroughs, and project guides ship with every board — written for the bench, not the datasheet."
          />
          <p className="shop-section-note">Guides included with every SouryaPro</p>
        </div>

        <div className="leaf-resources__inner">
          <ul className="leaf-resource-list">
            {souryaPro.resources.map((resource) => (
              <li className="leaf-resource" key={resource.title}>
                <span className="leaf-resource__icon">
                  <FileText size={16} aria-hidden="true" />
                </span>
                <span className="leaf-resource__body">
                  <strong>{resource.title}</strong>
                  <span>{resource.description}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="leaf-resources__aside">
            <div className="site-board">
              <p className="site-eyebrow">Support</p>
              <h3>Need a hand with your build?</h3>
              <p>
                Tell us what you are making. We can help with pin selection, power, firmware setup,
                and classroom rollouts.
              </p>
              <Button asChild variant="outline">
                <Link to="/" hash="contact">
                  Contact the team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="site-section shop-steps" aria-label="How ordering works">
      <div className="site-container">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              From interest to <em>delivery.</em>
            </>
          }
          description="No shopping cart yet — just a short, human process while the store is in preview."
        />

        <ol className="shop-steps__grid">
          {orderSteps.map((step, index) => (
            <li className="shop-step" key={step.title}>
              <span className="shop-step__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ShopCta() {
  return (
    <section className="shop-cta" aria-label="Pre-order SouryaPro">
      <div className="site-container shop-cta__inner">
        <div>
          <p className="site-eyebrow">Pre-order</p>
          <h2>
            Ready to <em>build?</em>
          </h2>
          <p>
            Reserve SouryaPro for your next project, or ask us about classroom and bulk pricing. We
            will confirm availability and pricing before anything is committed.
          </p>
        </div>
        <div className="shop-cta__actions">
          <Button asChild variant="glass" size="lg" className="site-cta">
            <a href="#preorder">
              Pre-order SouryaPro
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="footer" size="lg" className="site-cta">
            <Link to="/training">Explore training</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ProductsPage() {
  const [selectedVariant, setSelectedVariant] = useState(souryaPro.variants[0]?.name ?? "");

  return (
    <>
      <ShopHero />
      <ShopJumpNav />
      <SouryaHero />
      <SouryaSpecs />
      <SouryaFeatures />
      <SouryaModules />
      <SouryaVariants onSelect={setSelectedVariant} />
      <PreorderForm selectedVariant={selectedVariant} onVariantChange={setSelectedVariant} />
      <SouryaApplications />
      <SouryaResources />
      <ProcessSection />
      <ShopCta />
    </>
  );
}
