import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  FileText,
  Package,
  Plane,
  Route,
} from "lucide-react";

import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { PreorderForm } from "@/components/preorder-form";
import { SouryaPoster } from "@/components/pages/sourya-poster";
import { Button } from "@/components/ui/button";
import { siteAssets } from "@/lib/site-assets";
import { souryaPro } from "@/lib/sourya-pro";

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

const boardViews = [
  {
    image: siteAssets.souryaProBoardView1,
    alt: "SouryaPro Board 2.0 top view: a leaf-shaped green PCB with edge-mounted headers, the ESP32 module and a USB-C port",
    label: "Top view",
    meta: "Leaf outline · edge-mounted headers",
    width: 1263,
    height: 664,
  },
  {
    image: siteAssets.souryaProBoardView2,
    alt: "SouryaPro Board 2.0 viewed from the opposite edge, showing the STM32, the ESP32 and the power section",
    label: "Board detail",
    meta: "STM32 · ESP32 · 32 GPIO",
    width: 1234,
    height: 680,
  },
];

const boardPins = [
  "16 / 32 / 64 GPIO",
  "3 USART",
  "2 I²C",
  "6 ADC",
  "1 VIN",
  "+3.3 V / +5 V",
  "1 RESET",
  "4 GND",
];

const droneApplications = [
  { icon: Plane, label: "Drone", detail: "Aerial survey, inspection and field monitoring" },
  { icon: Package, label: "Cargo", detail: "Short-range payload and supply runs" },
  { icon: Car, label: "Autonomous vehicle", detail: "Driverless ground platforms" },
  {
    icon: Route,
    label: "Autonomous line follower",
    detail: "Routing, competition and factory floors",
  },
];

function ShopJumpNav() {
  return (
    <nav className="shop-jump" aria-label="On this page">
      <div className="site-container shop-jump__inner">
        <a href="#souryapro">Overview</a>
        <a href="#souryapro-board">Board</a>
        <a href="#souryapro-drone">Drone</a>
        <a href="#souryapro-specs">Specifications</a>
        <a href="#souryapro-features">Features</a>
        <a href="#souryapro-modules">Modules</a>
        <a href="#souryapro-applications">Applications</a>
        <a href="#souryapro-variants">Variants</a>
        <a href="#preorder">Pre-order</a>
        <a href="#souryapro-docs">Documentation</a>
      </div>
    </nav>
  );
}

function SouryaBoardGallery() {
  return (
    <section
      className="site-section shop-board"
      id="souryapro-board"
      aria-label="SouryaPro Board 2.0 board photos"
    >
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="The board"
            title={
              <>
                Leaf-shaped, <em>by design.</em>
              </>
            }
            description="The custom PCB carries the STM32 and ESP32 on a leaf outline, with headers along the edge so sensors, displays and motors plug straight in."
          />
          <p className="shop-section-note">Custom leaf-shaped PCB · Made in India</p>
        </div>

        <div className="shop-board__grid">
          {boardViews.map((view, index) => (
            <Reveal key={view.label} delay={index * 80} className="shop-board__item">
              <div className="shop-board__media">
                <img
                  src={view.image}
                  alt={view.alt}
                  width={view.width}
                  height={view.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="shop-board__caption">
                <h3>{view.label}</h3>
                <p>{view.meta}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="shop-board__detail">
          <Reveal className="shop-board__rationale">
            <p className="site-eyebrow">Why a leaf</p>
            <p>
              The board is shaped after a peepal leaf, so the platform carries a recognisable form
              without giving up any of its function. Nature-inspired design sits on top of a fully
              operational board — a deliberate detail you can see before you power it up.
            </p>
          </Reveal>

          <Reveal delay={80} className="shop-board__header">
            <p className="site-eyebrow">Header breakout · 40 pins</p>
            <ul className="shop-board__pins">
              {boardPins.map((pin) => (
                <li key={pin}>{pin}</li>
              ))}
            </ul>
            <p className="shop-board__header-note">
              Development-kit header map, published with the SouryaPro deck.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SouryaDroneSection() {
  return (
    <section
      className="site-section shop-drone"
      id="souryapro-drone"
      aria-label="SouryaPro drone built by KanProkaGno"
    >
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Drone"
            title={
              <>
                The same board, <em>airborne.</em>
              </>
            }
            description="SouryaPro Board 2.0 does not stay on the bench. It sits at the centre of the quadcopter our team designs, assembles and flies."
          />
          <p className="shop-section-note">In-house airframe · SouryaPro-powered</p>
        </div>

        <div className="shop-drone__grid">
          <Reveal className="shop-drone__media">
            <span className="shop-drone__tag">Team build</span>
            <img
              src={siteAssets.souryaProDrone}
              alt="The KanProkaGno team's SouryaPro-powered quadcopter, with the leaf-shaped board mounted at its centre"
              width={900}
              height={852}
              loading="lazy"
              decoding="async"
            />
            <p className="shop-drone__caption">SouryaPro-powered quadcopter · flown by the team</p>
          </Reveal>

          <Reveal delay={80} className="shop-drone__body">
            <h3 className="shop-drone__title">A working platform, not a mock-up.</h3>
            <p className="shop-drone__lede">
              The drone runs on the same dual-controller architecture as the board: the STM32 keeps
              real-time control tight, while the ESP32 carries the wireless link and telemetry.
            </p>
            <p>
              That makes it the shortest route from a prototype on the desk to something that
              actually leaves the ground — and a live reference for teams building their own aerial
              platform.
            </p>

            <ul className="shop-drone__facts">
              <li>
                <strong>STM32 + ESP32</strong>
                <span>Real-time control and connectivity on one board</span>
              </li>
              <li>
                <strong>In-house build</strong>
                <span>Designed, assembled and flight-tested by our team</span>
              </li>
              <li>
                <strong>Open to collaboration</strong>
                <span>Payload, autonomy and inspection work with partners</span>
              </li>
            </ul>

            <div className="shop-drone__apps">
              <p className="site-eyebrow">Application areas</p>
              <ul>
                {droneApplications.map((application) => (
                  <li key={application.label}>
                    <span className="shop-drone__app-icon">
                      <application.icon size={16} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{application.label}</strong>
                      <span>{application.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shop-drone__actions">
              <Button asChild variant="outline">
                <Link to="/" hash="contact">
                  Discuss a drone build
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </Reveal>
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
      <SouryaPoster />
      <ShopJumpNav />
      <SouryaBoardGallery />
      <SouryaDroneSection />
      <SouryaVariants onSelect={setSelectedVariant} />
      <PreorderForm selectedVariant={selectedVariant} onVariantChange={setSelectedVariant} />
      <SouryaResources />
      <ProcessSection />
      <ShopCta />
    </>
  );
}
